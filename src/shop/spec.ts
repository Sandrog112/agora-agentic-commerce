// The shop (buyer-side) MCP server definition, for one merchant or all of them.
// Transport-free: local.ts serves it over stdio, http.ts over HTTP.

import { loadCatalog, loadMerchants } from "../catalog/store.ts";
import { TOOLS, type Ctx } from "./tools.ts";
import { productView, VIEW_URI } from "./view.ts";
import { ToolError, type ToolDef, type ServerSpec } from "../mcp/rpc.ts";

// How each tool is presented: a short title, read-only hints, and which tools show the product view.
// Research tools return text only; the buyer sees cards just once, at the end of the
// answer, from show_products (and from create_checkout when preparing an order).
const PRESENTATION: Record<string, Pick<ToolDef, "title" | "uiResourceUri" | "structured">> = {
  search_catalog: { title: "Search Georgian shops" },
  show_products: { title: "Show picks", uiResourceUri: VIEW_URI, structured: true },
  get_product: { title: "Product details" },
  get_merchant: { title: "Shop delivery and terms" },
  check_availability: { title: "Check live price and stock" },
  create_checkout: { title: "Prepare checkout", uiResourceUri: VIEW_URI, structured: true },
};

export function shopSpec(scope?: string): ServerSpec {
  const ctx = (): Ctx => ({
    // Re-read on every call so a fresh import shows up without a restart.
    products: loadCatalog(scope),
    merchants: loadMerchants().filter(m => !scope || m.id === scope),
    scope,
  });

  const tools: Record<string, ToolDef> = Object.fromEntries(Object.entries(TOOLS).map(([name, t]) => [name, {
    description: t.description,
    inputSchema: t.inputSchema,
    // Nothing here changes data anywhere. Tools marked openWorld also read the shop's live pages.
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: "openWorld" in t && !!t.openWorld },
    ...PRESENTATION[name],
    run: (a: any) => {
      if (scope && a?.merchant_id && a.merchant_id !== scope) throw new ToolError("OUT_OF_SCOPE", `This server only serves ${scope}.`);
      return t.run(ctx(), a);
    },
  }]));

  const shop = scope ? loadMerchants().find(m => m.id === scope) : undefined;
  // Search words must match the catalog's language, which isn't always the buyer's.
  const languages = "Catalog languages (search understands English and Georgian in either script and small typos, but these work best): " +
    loadMerchants().filter(m => !scope || m.id === scope).map(m => `${m.name} (${m.id}): ${m.catalog_language ?? "unknown"}`).join("; ") + ". ";
  return {
    name: scope ? `agent-ready-${scope}` : "agent-ready-georgia",
    version: "0.5.0",
    instructions: (shop ? `${shop.name} (${shop.website}): ${shop.sells} ` : "Products from Georgian shops' own websites, in one searchable catalog. ") +
      languages +
      "Order of your reply: text first, cards last. The buyer reads your answer, then sees the cards below it. " +
      "1) Research with search_catalog, then get_product for each of your 3–5 picks (full details: taste, aroma, how it's made, the shop's description) and get_merchant (delivery and rules). These return text only; the buyer doesn't see them. " +
      "2) Write your whole answer, like a knowledgeable shop assistant: compare the picks using their details (wine: taste, aroma, colour, how it's made, vintage, region, alcohol; flowers: which flowers and colours, size, how it's presented; always price and the shop's description), say who each suits, name your top pick and why, and end with the delivery cost and how to buy. " +
      "3) As the very last step, call show_products ONCE with the same picks, best first, a short reason per pick (shown on its card) and the search you used (so the buyer can browse all matches): the cards, a compare switch and a basket appear right below your text. Use layout 'compare' when the buyer asks to compare. Write nothing after show_products. " +
      "For flowers and gifts, timing matters: check get_merchant for each florist's delivery areas, prices, time windows and same-day cutoff before recommending, and say whether it can arrive when the buyer needs it. " +
      "When the buyer wants to buy, write a sentence or two on what you're preparing, then call create_checkout last, with the items and their city (ask if you don't know; for flowers also when, the recipient and the card text): it checks price and stock live on each shop's site, works out delivery and arrival, totals across shops, and hands off to the shop's own checkout or a ready-written WhatsApp order, all shown in an order summary below your text. After it, add one short line only if it reports a price change, an item that can't be bought, or a cost to confirm. The buyer may also fill a basket and check out in the cards; you then get the basket as context. check_availability answers 'is it still in stock?'. Nothing is ordered or charged by these tools.",
    tools,
    resources: [productView()],
  };
}
