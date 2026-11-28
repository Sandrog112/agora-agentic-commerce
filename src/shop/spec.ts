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
    // Nothing here changes data anywhere: every tool only reads the catalog.
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    ...PRESENTATION[name],
    run: (a: any) => {
      if (scope && a?.merchant_id && a.merchant_id !== scope) throw new ToolError("OUT_OF_SCOPE", `This server only serves ${scope}.`);
      return t.run(ctx(), a);
    },
  }]));

  const shop = scope ? loadMerchants().find(m => m.id === scope) : undefined;
  // Search words must match the catalog's language, which isn't always the buyer's.
  const languages = "Catalog languages (write search keywords in these): " +
    loadMerchants().filter(m => !scope || m.id === scope).map(m => `${m.name} (${m.id}): ${m.catalog_language ?? "unknown"}`).join("; ") + ". ";
  return {
    name: scope ? `agent-ready-${scope}` : "agent-ready-georgia",
    version: "0.4.0",
    instructions: (shop ? `${shop.name} (${shop.website}): ${shop.sells} ` : "Products from Georgian shops' own websites, in one searchable catalog. ") +
      languages +
      "Research with search_catalog, get_product and get_merchant (delivery and rules); these return text only. " +
      "When you've chosen, call show_products ONCE with your 3–5 best picks, best first: the buyer sees them as product cards with photos. Keep your text before that call short. " +
      "After the cards, write a real recommendation, like a knowledgeable shop assistant: compare the picks using their details (wine: taste, aroma, colour, how it's made, vintage, region, alcohol; flowers: which flowers and colours, size, how it's presented; always price and the shop's description), say who each suits, name your top pick and why, and end with the delivery cost and how to buy. " +
      "For flowers and gifts, timing matters: check get_merchant for each florist's delivery areas, prices, time windows and same-day cutoff before recommending, and say whether it can arrive when the buyer needs it. " +
      "create_checkout prepares an order and hands the buyer to the shop's own checkout. Nothing is charged by these tools.",
    tools,
    resources: [productView()],
  };
}
