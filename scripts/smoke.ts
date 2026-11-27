// Smoke test: start the MCP server, list tools, search both shops, prepare a checkout.
//   node scripts/smoke.ts            (run an import first: npm run import:8000vintages)

import { spawn } from "node:child_process";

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

const init = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "smoke", version: "0" } });
console.log("server:", init.result.serverInfo.name);
console.log("tools:", (await rpc("tools/list")).result.tools.map((t: any) => t.name).join(", "));

const wine = await tool("search_catalog", { query: "saperavi", merchant_id: "8000vintages", limit: 3 });
console.log(`\nwine 'saperavi': ${wine.count} hits`); for (const r of wine.results) console.log("  ", r.price.amount, r.price.currency, "|", r.title, "|", r.details);

const books = await tool("search_catalog", { merchant_id: "biblusi", limit: 3 });
console.log(`\nbooks: ${books.count} hits`); for (const r of books.results) console.log("  ", r.price.amount, r.price.currency, "|", r.title, "|", r.details);

const ids = [wine.results[0]?.id, books.results[0]?.id].filter(Boolean).map(id => ({ id, quantity: 1 }));
const co = await tool("create_checkout", { items: ids, delivery_area: "Tbilisi" });
console.log("\ncheckout:"); for (const c of co.checkouts ?? []) console.log("  ", c.merchant, "| subtotal", c.subtotal.amount, "| delivery", JSON.stringify(c.delivery), "\n    →", c.continue_urls.join(" "));

srv.stdin.end();
