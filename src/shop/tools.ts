// Shopper-side tools. Read-only over the catalog; checkout hands the buyer to the shop's own page.
// Tool names follow the UCP shopping vocabulary (search_catalog, get_product, create_checkout)
// so agents that already shop elsewhere recognise them.

import type { Merchant, Product } from "../catalog/schema.ts";
import { ToolError } from "../mcp/rpc.ts";
import { termMatchers, type Term } from "../catalog/vocab.ts";

export interface Ctx { products: Product[]; merchants: Merchant[]; scope?: string }

const lc = (s: unknown) => String(s ?? "").toLowerCase();
const tokens = (q: string) => lc(q).split(/[^\p{L}\p{N}]+/u).filter(t => t.length > 1);

// Title and brand count most, then category and attributes, then the description.
// Each query word is a matcher: the word itself, or (through data/vocab) any of its forms in
// another language, e.g. "roses" also matches "ვარდი", "ვარდების" and the tag "rose".
// Only products tagged with a vocabulary match through it, so "roses" doesn't find a rosé wine.
function score(p: Product, q: Term[]) {
  const title = lc([p.title, p.title_en, p.brand].join(" "));
  const facets = lc([p.category.join(" "), Object.values(p.attributes).join(" ")].join(" "));
  const desc = lc(p.description);
  const tagged = !!p.source.derived?.length;
  let s = 0, matched = 0;
  for (const t of q) {
    const w = t(title, tagged) ? 3 : t(facets, tagged) ? 2 : t(desc, tagged) ? 1 : 0;
    s += w; if (w) matched++;
  }
  return matched ? s + matched * 10 : 0; // matching more of the words beats matching one word well
}

// Don't let one shop fill the whole list: among the strong matches (within 60% of the best
// score), take each shop's next best in turn, shops ordered by their best match.
function mixShops<T extends { p: Product; score: number }>(ranked: T[], limit: number): T[] {
  if (!ranked.length) return ranked;
  const strong = ranked.filter(x => x.score >= ranked[0].score * 0.6);
  const queues = new Map<string, T[]>();
  for (const x of strong) { const k = x.p.merchant_id; if (!queues.has(k)) queues.set(k, []); queues.get(k)!.push(x); }
  const out: T[] = [];
  while (out.length < limit && [...queues.values()].some(q => q.length)) for (const q of queues.values()) if (q.length && out.length < limit) out.push(q.shift()!);
  const taken = new Set(out);
  return [...out, ...ranked.filter(x => !taken.has(x) && !strong.includes(x))].slice(0, limit);
}

function attrMatches(p: Product, filters: Record<string, unknown> | undefined) {
  if (!filters) return true;
  return Object.entries(filters).every(([k, v]) => {
    const have = p.attributes[k];
    if (have == null) return false;
    const m = String(v).match(/^(<=|>=|<|>)\s*(\d+(?:\.\d+)?)$/);
    if (m) {
      const n = parseFloat(have), x = parseFloat(m[2]);
      return Number.isFinite(n) && (m[1] === "<=" ? n <= x : m[1] === ">=" ? n >= x : m[1] === "<" ? n < x : n > x);
    }
    return lc(have).includes(lc(v));
  });
}

function summary(p: Product) {
  const a = p.attributes;
  const key = ["grape", "region", "vintage", "volume", "colour", "technology", "publisher", "year", "language", "isbn", "flowers", "colours", "stems", "arrangement", "includes", "occasion"]
    .filter(k => a[k]).map(k => `${k}: ${a[k]}`).join(", ");
  return {
    id: p.id, merchant_id: p.merchant_id, title: p.title, ...(p.title_en && p.title_en !== p.title ? { title_en: p.title_en } : {}),
    brand: p.brand, category: p.category, price: p.price, in_stock: p.in_stock, details: key || undefined, url: p.url,
    image: p.images[0],
  };
}

export const TOOLS = {
  search_catalog: {
    description: "Search products from Georgian shops' own websites (wine, books, flowers and gifts, more over time). Returns text for you to compare; to show the buyer cards, call show_products with your final picks. Prices are what the shop's site showed at the time in `fetched_at`. Write the query in the shop's catalog language (see the server instructions or get_merchant's catalog_language), not necessarily the buyer's language.",
    inputSchema: { type: "object", properties: {
      query: { type: "string", description: "free text, e.g. 'saperavi qvevri', 'children science', 'red roses', 'ვარდები' (roses, for a Georgian catalog), an ISBN" },
      merchant_id: { type: "string", description: "limit to one shop, e.g. 8000vintages, biblusi" },
      category: { type: "string", description: "e.g. wine, red, white, dry, semi-sweet, sparkling, qvevri, amber, books, flowers" },
      attributes: { type: "object", description: "filters on product attributes, e.g. {\"grape\": \"saperavi\", \"region\": \"kakheti\", \"vintage\": \"<=2020\"} or, for flowers (English tags on every florist, whatever the catalog language), {\"flowers\": \"rose\", \"colours\": \"red\", \"stems\": \">=11\", \"arrangement\": \"box\", \"occasion\": \"birthday\"}. Text matches if it contains the value; numbers accept <, <=, >, >=. Call get_merchant to see a shop's attribute keys." },
      min_price: { type: "number" }, max_price: { type: "number", description: "in the product's currency (usually GEL)" },
      in_stock_only: { type: "boolean", description: "default true" },
      limit: { type: "number", description: "default 10, max 30" } } },
    run(ctx: Ctx, a: any) {
      const q = termMatchers(tokens(a.query || ""));
      const inStockOnly = a.in_stock_only !== false;
      const limit = Math.min(Number(a.limit) || 10, 30);
      const ranked = ctx.products
        .filter(p => !a.merchant_id || p.merchant_id === a.merchant_id)
        .filter(p => !a.category || p.category.some(c => lc(c) === lc(a.category)))
        .filter(p => a.max_price == null || p.price.amount <= a.max_price)
        .filter(p => a.min_price == null || p.price.amount >= a.min_price)
        .filter(p => !inStockOnly || p.in_stock !== false)
        .filter(p => attrMatches(p, a.attributes))
        .map(p => ({ p, score: q.length ? score(p, q) : 1 }))
        .filter(x => x.score > 0)
        .sort((x, y) => y.score - x.score || x.p.price.amount - y.p.price.amount);
      const hits = a.merchant_id ? ranked.slice(0, limit) : mixShops(ranked, limit);
      const shown = new Set(hits.map(x => x.p.merchant_id));
      // Nothing found: say why it might be, so the assistant can retry well instead of guessing.
      const searched = ctx.merchants.filter(m => !a.merchant_id || m.id === a.merchant_id);
      const hint = hits.length ? undefined :
        "No matches. Search words must be in each shop's catalog language: " +
        searched.map(m => `${m.id} = ${m.catalog_language ?? "unknown"}`).join("; ") +
        ". Try keywords in that language, fewer words, or fewer filters" + (inStockOnly ? " (in_stock_only is on)." : ".");
      return {
        count: hits.length,
        results: hits.map(x => summary(x.p)),
        shops: Object.fromEntries(ctx.merchants.filter(m => shown.has(m.id)).map(m => [m.id, m.name])),
        ...(hint ? { hint } : {}),
      };
    },
  },

  show_products: {
    description: "Show the buyer your 3–5 best picks as product cards (photo, price, stock, link to the shop). Call it ONCE, when you've chosen, best first; not for intermediate searches. It returns each pick's full details (for wine: taste, aroma, how it's made; for flowers: the description and title; for every product: price, stock, description…) so that, below the cards, you can write your recommendation: compare the picks, say who each suits, and explain your top pick.",
    inputSchema: { type: "object", required: ["ids"], properties: {
      ids: { type: "array", items: { type: "string" }, minItems: 1, maxItems: 5, description: "product ids from search_catalog, best first (3–5)" },
      heading: { type: "string", description: "short heading for the cards, e.g. 'Dry qvevri Saperavi under 50 ₾'" } } },
    run(ctx: Ctx, a: any) {
      const ids: string[] = (Array.isArray(a.ids) ? a.ids : [a.ids]).filter(Boolean).slice(0, 5);
      const picks = ids.map(id => ctx.products.find(p => p.id === id)).filter((p): p is Product => !!p);
      if (!picks.length) throw new ToolError("NOT_FOUND", "None of those ids are in the catalog. Use ids returned by search_catalog.");
      const shown = new Set(picks.map(p => p.merchant_id));
      return {
        picks: true,
        heading: a.heading ? String(a.heading).slice(0, 80) : undefined,
        count: picks.length,
        // Card fields for the view, plus everything the shop says, for the written recommendation.
        results: picks.map(p => ({
          ...summary(p),
          attributes: p.attributes,
          description: p.description ? p.description.slice(0, 400) : undefined,
          price_read_at: p.source.fetched_at,
        })),
        shops: Object.fromEntries(ctx.merchants.filter(m => shown.has(m.id)).map(m => [m.id, m.name])),
        next: "The buyer now sees these as cards above your next words. Write your recommendation below them: compare the picks using the details here (wine: taste, aroma, colour, how it's made, vintage, region, alcohol; flowers: which flowers and colours, size, how it's presented; always price and description), say who each one suits, name your top pick and why, and finish with the delivery cost and how to buy. Don't just repeat what the cards already show.",
      };
    },
  },

  get_product: {
    description: "Everything known about one product: all attributes, images, description, product page, and when it was read from the shop's site.",
    inputSchema: { type: "object", required: ["id"], properties: { id: { type: "string", description: "from search_catalog" } } },
    run(ctx: Ctx, a: any) {
      const p = ctx.products.find(x => x.id === a.id);
      if (!p) throw new ToolError("NOT_FOUND", `No product ${a.id}`);
      return { ...p, merchant_name: ctx.merchants.find(m => m.id === p.merchant_id)?.name };
    },
  },

  get_merchant: {
    description: "A shop's delivery prices and times, payment, age restrictions, contact and policy links.",
    inputSchema: { type: "object", required: ["merchant_id"], properties: { merchant_id: { type: "string" } } },
    run(ctx: Ctx, a: any) {
      const m = ctx.merchants.find(x => x.id === a.merchant_id);
      if (!m) throw new ToolError("NOT_FOUND", `No merchant ${a.merchant_id}`);
      const mine = ctx.products.filter(p => p.merchant_id === m.id);
      const count = (xs: string[]) => Object.entries(xs.reduce<Record<string, number>>((acc, x) => ((acc[x] = (acc[x] ?? 0) + 1), acc), {})).sort((a, b) => b[1] - a[1]);
      return {
        ...m,
        products_in_catalog: mine.length,
        in_stock: mine.filter(p => p.in_stock).length,
        categories: count(mine.flatMap(p => p.category)).slice(0, 20),
        attribute_keys: count(mine.flatMap(p => Object.keys(p.attributes))).map(([k]) => k),
        last_read: mine.map(p => p.source.fetched_at).sort().at(-1),
      };
    },
  },

  create_checkout: {
    description: "Prepare a purchase. Returns, per shop, the items, the subtotal, delivery info and the link where the buyer finishes and pays on the shop's own site. Nothing is ordered or charged by this tool.",
    inputSchema: { type: "object", required: ["items"], properties: {
      items: { type: "array", items: { type: "object", required: ["id"], properties: { id: { type: "string" }, quantity: { type: "number" } } } },
      delivery_area: { type: "string", description: "e.g. Tbilisi" } } },
    run(ctx: Ctx, a: any) {
      const lines = (a.items || []).map((it: any) => {
        const p = ctx.products.find(x => x.id === it.id);
        if (!p) throw new ToolError("NOT_FOUND", `No product ${it.id}`);
        if (p.in_stock === false) throw new ToolError("OUT_OF_STOCK", `${p.title} was out of stock when last read (${p.source.fetched_at}).`);
        return { p, qty: Math.max(1, Math.floor(Number(it.quantity) || 1)) };
      });
      const byMerchant = new Map<string, typeof lines>();
      for (const l of lines) byMerchant.set(l.p.merchant_id, [...(byMerchant.get(l.p.merchant_id) || []), l]);
      const checkouts = [...byMerchant.entries()].map(([mid, ls]) => {
        const m = ctx.merchants.find(x => x.id === mid);
        const subtotal = Math.round(ls.reduce((s, l) => s + l.p.price.amount * l.qty, 0) * 100) / 100;
        const area = a.delivery_area ? m?.delivery.find(d => lc(d.area).includes(lc(a.delivery_area))) : undefined;
        const delivery = area ? { ...area, price_gel: area.free_over_gel && subtotal >= area.free_over_gel ? 0 : area.price_gel } : m?.delivery;
        return {
          merchant_id: mid, merchant: m?.name,
          status: "requires_escalation",
          items: ls.map(l => ({ id: l.p.id, title: l.p.title, quantity: l.qty, unit_price: l.p.price, url: l.p.url, image: l.p.images[0] })),
          subtotal: { amount: subtotal, currency: ls[0].p.price.currency },
          delivery,
          ...(m?.age_restricted ? { age_restricted: m.age_restricted } : {}),
          continue_urls: ls.map(l => l.p.url),
          instructions: `Open each link, add the item(s) to the cart on ${m?.name ?? mid}'s site and pay there. Prices were read ${ls[0].p.source.fetched_at}; the shop's checkout shows the final price.`,
        };
      });
      return { checkouts };
    },
  },
} satisfies Record<string, { description: string; inputSchema: any; run: (ctx: Ctx, a: any) => any }>;
