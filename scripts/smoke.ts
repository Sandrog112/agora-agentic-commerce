// Smoke test: start the MCP server, list tools, search in several languages, show picks,
// and prepare checkouts (Tbilisi, a region, a florist on WhatsApp).
//   node scripts/smoke.ts           offline: uses the catalog only
//   node scripts/smoke.ts --live    also re-checks prices on the shops' live pages

import { spawn } from "node:child_process";

const LIVE = process.argv.includes("--live");
const srv = spawn(process.execPath, ["src/shop/local.ts"], { stdio: ["pipe", "pipe", "inherit"] });
let buf = "";
const waiting = new Map<number, (v: any) => void>();
srv.stdout.on("data", d => {
  buf += d;
  let i;
  while ((i = buf.indexOf("\n")) >= 0) {
    const msg = JSON.parse(buf.slice(0, i)); buf = buf.slice(i + 1);
    waiting.get(msg.id)?.(msg); waiting.delete(msg.id);
  }
});
let n = 0;
const rpc = (method: string, params: any = {}) => new Promise<any>(res => { const id = ++n; waiting.set(id, res); srv.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n"); });
const tool = async (name: string, args: any) => { const r = await rpc("tools/call", { name, arguments: args }); const out = JSON.parse(r.result.content[0].text); return r.result.isError ? { ERROR: out } : out; };
let failed = 0;
const check = (ok: boolean, what: string) => { console.log(ok ? "  ok  " : "  FAIL", what); if (!ok) failed++; };
const top = (r: any, k = 3) => (r.results ?? []).slice(0, k).map((x: any) => `${x.price.amount} ₾ ${x.title}`).join(" | ");

const init = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "smoke", version: "0" } });
console.log("server:", init.result.serverInfo.name, init.result.serverInfo.version);
const tools = (await rpc("tools/list")).result.tools.map((t: any) => t.name);
console.log("tools:", tools.join(", "));
check(["search_catalog", "show_products", "check_availability", "get_product", "get_merchant", "create_checkout"].every(t => tools.includes(t)), "all six tools listed");

console.log("\nsearch");
const wine = await tool("search_catalog", { query: "saperavi qvevri", max_price: 50, limit: 5 });
console.log("   saperavi qvevri ≤ 50:", top(wine));
check(wine.count > 0 && wine.results.every((r: any) => r.price.amount <= 50), "English wine search with a price cap");
const ka = await tool("search_catalog", { query: "საფერავი", limit: 3 });
console.log("   საფერავი:", top(ka));
check(ka.count > 0 && /saperavi/i.test(ka.results[0].title + ka.results[0].details), "Georgian script finds Saperavi");
const typo = await tool("search_catalog", { query: "saperavy", limit: 3 });
check(typo.count > 0, "a typo still finds Saperavi");
const roses = await tool("search_catalog", { query: "ვარდები", category: "flowers", limit: 3 });
console.log("   ვარდები:", top(roses));
check(roses.count > 0, "Georgian 'roses' finds bouquets");
const books = await tool("search_catalog", { merchant_id: "biblusi", limit: 3 });
check(books.count > 0, "Biblusi has products");
const near = await tool("search_catalog", { merchant_id: "8000vintages", min_price: 120, max_price: 180, limit: 3 });
check(near.count > 0 && near.results[0].price.amount > 125, "a price window lists wines near its middle first, not the cheapest");

console.log("\nshow_products");
const ids = wine.results.slice(0, 3).map((r: any) => r.id);
const picks = await tool("show_products", { ids, reasons: ["Best value", "Older vintage", "Lightest"], search: { query: "saperavi qvevri", max_price: 50 } });
check(picks.count === 3 && picks.results[0].reason === "Best value", "picks carry their reasons");
check(!!picks.merchants?.["8000vintages"]?.free_over_gel, "picks say where free delivery starts");

console.log("\ncheckout");
const verify = LIVE;
const co = await tool("create_checkout", { items: [{ id: ids[0], quantity: 2 }, { id: ids[0] }, { id: books.results[0].id }], delivery_area: "Tbilisi", verify });
for (const c of co.checkouts ?? []) console.log("  ", c.merchant, "| items", c.subtotal.amount, "| delivery", c.delivery.cost_gel, c.delivery.arrives ?? "", "| total", c.total.amount, LIVE ? "| live: " + c.items.map((i: any) => i.live?.status).join(",") : "");
check(co.checkouts?.[0]?.items?.[0]?.quantity === 3, "repeated items are merged");
check(co.totals?.total > 0 && co.checkouts.length === 2, "totals across two shops");
// 8000 Vintages prices regional delivery by bottle count (other wine shops deliver in Tbilisi only).
const v8000 = wine.results.find((r: any) => r.merchant_id === "8000vintages")?.id ?? ids[0];
const region = await tool("create_checkout", { items: [{ id: v8000, quantity: 8 }], delivery_area: "ბათუმი", verify: false });
check(region.checkouts?.[0]?.delivery?.cost_gel === 30, "Batumi in Georgian: 8 bottles = 30 ₾ regional delivery");
const flower = roses.results.find((r: any) => r.merchant_id === "lilat" || r.merchant_id === "flowerstore" || r.merchant_id === "amelie");
if (flower) {
  const fc = await tool("create_checkout", { items: [{ id: flower.id }], delivery_area: "Vake, Tbilisi", recipient: { name: "Test" }, card_message: "Happy birthday", verify: false });
  check(!!fc.checkouts?.[0]?.whatsapp_order?.url?.startsWith("https://wa.me/"), "florist order comes with a WhatsApp draft");
}
if (LIVE) {
  const av = await tool("check_availability", { ids: ids.slice(0, 2) });
  check(av.checks?.every((c: any) => c.status !== "not_checked"), "live check reads the shop's pages");
}

srv.stdin.end();
console.log(failed ? `\n${failed} check(s) failed` : "\nall checks passed");
process.exitCode = failed ? 1 : 0;
