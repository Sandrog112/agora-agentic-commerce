// Re-apply a merchant's field vocabulary (recipe.vocab) to its imported catalog, without
// fetching anything. New imports are tagged automatically; use this after editing data/vocab.
//
//   node scripts/tag.ts            # every merchant whose recipe names a vocabulary
//   node scripts/tag.ts amelie lilat

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { DATA } from "../src/lib/paths.ts";
import { loadMerchants } from "../src/catalog/store.ts";
import { loadRecipe } from "../src/importer/recipe.ts";
import { loadVocab, tagProduct } from "../src/catalog/vocab.ts";
import type { CatalogFile } from "../src/catalog/schema.ts";

const ids = process.argv.slice(2).length ? process.argv.slice(2) : loadMerchants().map(m => m.id);
for (const id of ids) {
  const name = loadRecipe(id)?.vocab;
  const vocab = name ? loadVocab(name) : null;
  const file = join(DATA, "catalog", `${id}.json`);
  if (!vocab || !existsSync(file)) continue;
  const cat: CatalogFile = JSON.parse(readFileSync(file, "utf8"));
  cat.products = cat.products.map(p => tagProduct(p, vocab));
  writeFileSync(file, JSON.stringify(cat, null, 2));
  const has = (k: string) => cat.products.filter(p => p.attributes[k]).length;
  const keys = [...new Set(cat.products.flatMap(p => p.source.derived ?? []))];
  console.log(`${id}: ${cat.products.length} products tagged with "${name}": ${keys.map(k => `${k} ${has(k)}`).join(", ")}`);
}
