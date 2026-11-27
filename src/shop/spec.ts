// The shop (buyer-side) MCP server definition, for one merchant or all of them.
// Transport-free: local.ts serves it over stdio, http.ts over HTTP.

import { loadCatalog, loadMerchants } from "../catalog/store.ts";
import { TOOLS, type Ctx } from "./tools.ts";
import { productView, VIEW_URI } from "./view.ts";
import { ToolError, type ToolDef, type ServerSpec } from "../mcp/rpc.ts";

// How each tool is presented: a short title, read-only hints, and which tools show the product view.
const PRESENTATION: Record<string, Pick<ToolDef, "title" | "uiResourceUri" | "structured">> = {
  search_catalog: { title: "Search Georgian shops", uiResourceUri: VIEW_URI, structured: true },
  get_product: { title: "Product details", uiResourceUri: VIEW_URI, structured: true },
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
  return {
    name: scope ? `agent-ready-${scope}` : "agent-ready-georgia",
    version: "0.4.0",
    instructions: (shop ? `${shop.name} (${shop.website}): ${shop.sells} ` : "Products from Georgian shops' own websites, in one searchable catalog. ") +
      "Find with search_catalog, details with get_product, delivery and rules with get_merchant, and create_checkout to hand the buyer to the shop's own checkout. Search, product and checkout results also appear as product cards with photos. Nothing is charged by these tools.",
    tools,
    resources: [productView()],
  };
}
