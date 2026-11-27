// SHOP MCP over stdio (local): what a buyer's assistant connects to on this machine.
//
//   node src/shop/local.ts                          # all merchants ("Georgia")
//   node src/shop/local.ts --merchant 8000vintages  # one merchant's own MCP
//
// The public version, for any assistant anywhere, is src/shop/http.ts.

import { serveStdio } from "../mcp/stdio.ts";
import { shopSpec } from "./spec.ts";

const mIdx = process.argv.indexOf("--merchant");
const scope = mIdx > 0 ? process.argv[mIdx + 1] : process.env.MERCHANT || undefined;
serveStdio(shopSpec(scope));
