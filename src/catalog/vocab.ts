// Field vocabularies (data/vocab/<name>.json): words in English and Georgian for one field of
// commerce, e.g. flowers. Two uses, both deterministic:
//   - tagProduct: at import, read the shop's own title and description and add English
//     attributes (flowers: rose, colours: red, stems: 11…), listed in source.derived;
//   - termMatchers: at search time, a word in any language matches its other forms.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { DATA } from "../lib/paths.ts";
import type { Product } from "./schema.ts";

interface Entry { key: string; patterns: string[] }
interface VocabFile { groups: Record<string, Entry[]>; counts?: { attribute: string; group: string; units: string[] } }
interface Compiled { name: string; groups: Record<string, { key: string; res: RegExp[] }[]>; counts?: VocabFile["counts"] }

const DIR = join(DATA, "vocab");
const cache = new Map<string, Compiled>();

export function loadVocab(name: string): Compiled | null {
  if (cache.has(name)) return cache.get(name)!;
  const f = join(DIR, `${name}.json`);
  if (!existsSync(f)) return null;
  const v: VocabFile = JSON.parse(readFileSync(f, "utf8"));
  const c: Compiled = { name, counts: v.counts, groups: Object.fromEntries(Object.entries(v.groups).map(([g, es]) =>
    [g, es.map(e => ({ key: e.key, res: e.patterns.map(p => new RegExp(p, "iu")) }))])) };
  cache.set(name, c);
  return c;
}

export function allVocabs(): Compiled[] {
  if (!existsSync(DIR)) return [];
  return readdirSync(DIR).filter(f => f.endsWith(".json")).map(f => loadVocab(f.slice(0, -5))!).filter(Boolean);
}

/**
 * How many stems: a number next to a flower word ("11 Red Roses", "101 ვარდი", "Spray Rose 21 pcs").
 * Prices are skipped: a number followed by a currency, or equal to the product's price.
 */
function countIn(text: string, v: Compiled, price?: number): string | undefined {
  if (!v.counts) return;
  const isFlower = (w: string) => v.groups[v.counts!.group]?.some(e => e.res.some(r => r.test(w)));
  const unit = new RegExp(`^(?:${v.counts.units.map(u => u.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\.?$`, "iu");
  const words = text.split(/[\s,;:+()«»"“”]+/).filter(Boolean);
  for (let i = 0; i < words.length; i++) {
    if (!/^\d{1,4}$/.test(words[i]) || Number(words[i]) < 1 || Number(words[i]) === price) continue;
    if (/^(?:₾|gel|lari|ლარ|ლ\.?$)/iu.test(words[i + 1] ?? "")) continue;
    if (words.slice(i + 1, i + 5).some(isFlower)) return words[i];                       // "19 premium red roses"
    if (unit.test(words[i + 1] ?? "") && words.slice(Math.max(0, i - 4), i).some(isFlower)) return words[i]; // "Spray Rose 21 pcs"
  }
}

/** English attributes read from the product's own text. The shop's own attributes win. */
export function tagProduct(p: Product, v: Compiled): Product {
  const text = `${p.title}\n${p.description ?? ""}`;
  const previous = new Set(p.source.derived ?? []);
  const attributes = Object.fromEntries(Object.entries(p.attributes).filter(([k]) => !previous.has(k))); // re-derive from scratch
  p = { ...p, attributes, source: { ...p.source, derived: [] } };
  const derived = new Set<string>();
  for (const [group, entries] of Object.entries(v.groups)) {
    if (p.attributes[group] && !derived.has(group)) continue;
    const keys = [...new Set(entries.filter(e => e.res.some(r => r.test(text))).map(e => e.key))];
    if (keys.length) { attributes[group] = keys.join(", "); derived.add(group); }
  }
  if (v.counts && !(p.attributes[v.counts.attribute] && !derived.has(v.counts.attribute))) {
    const n = countIn(p.title, v) ?? countIn((p.description ?? "").slice(0, 200), v, p.price.amount);
    if (n) { attributes[v.counts.attribute] = n; derived.add(v.counts.attribute); }
  }
  return { ...p, attributes, source: { ...p.source, ...(derived.size ? { derived: [...derived] } : {}) } };
}

/**
 * One matcher per query word: the word itself, or, for products tagged with a vocabulary
 * (`tagged`), any form of the vocabulary entry it belongs to. Untagged products (wine, books)
 * only match the word itself, so "roses" doesn't turn up a rosé wine.
 */
export type Term = (text: string, tagged: boolean) => boolean;
export function termMatchers(words: string[]): Term[] {
  const vocabs = allVocabs();
  return words.map(w => {
    const entries = vocabs.flatMap(v => Object.values(v.groups).flat()).filter(e => e.key === w || e.res.some(r => r.test(w)));
    if (!entries.length) return (t: string) => t.includes(w);
    return (t: string, tagged: boolean) => t.includes(w) || (tagged && entries.some(e => t.includes(e.key) || e.res.some(r => r.test(t))));
  });
}
