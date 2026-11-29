# Agent-Ready Georgia

Paste a Georgian shop's website into the onboarding tool, and it becomes an MCP server that any shopping assistant can search and buy from. The shop changes nothing.

Merchants so far: **8000 Vintages** (wine, [8000vintages.ge](https://8000vintages.ge), 1,442 wines) and **Biblusi** (books, toys and stationery, [biblusi.ge](https://biblusi.ge), first 200 items).

## How it works

```
 OPERATOR                                   THIS REPO                                    BUYER'S ASSISTANT
 "make 8000vintages.ge agent-ready" ─► admin MCP ─► recipe ─► importer ─► catalog ─► shop MCP (public)
                                        analyze_site    (where products are,        search_catalog
                                        read_page        how to read them)          get_product
                                        save_merchant                               get_merchant
                                        save_recipe                                 create_checkout ─► shop's own page
                                        test_recipe
                                        start_import
                                        get_connection
```

- **Admin MCP** (`src/admin/`, private): the onboarding tools. Paste a link; the tools study the site, write a recipe, test it, import every product page, and return the connection details.
- **Shop MCP** (`src/shop/`, public): what buyers' assistants connect to. One per merchant (`/m/<merchant>/mcp`) or all merchants together (`/mcp`). Deployed to Google Cloud Run from the `Dockerfile`, which ships only this part.

## Repository layout

| Path | What |
|---|---|
| `src/shop/` | **Public** shop MCP: `tools.ts` (the four buyer tools), `spec.ts` (one shop or all), `view.ts` (product cards shown in the chat), `http.ts` (HTTP server for Cloud Run), `local.ts` (stdio, for local clients) |
| `src/admin/` | **Private** admin MCP: `server.ts` (onboarding tools), `analyze.ts` (site analysis and draft recipe) |
| `src/importer/` | Recipe-driven importer (`recipe.ts`), background jobs (`jobs.ts`), terminal runner (`run.ts`) |
| `src/catalog/` | The catalog format (`schema.ts`, the contract) and file storage (`store.ts`) |
| `src/mcp/` | Shared MCP protocol code: JSON-RPC handling (`rpc.ts`), stdio transport (`stdio.ts`) |
| `src/lib/` | Polite fetcher (robots.txt, 1 request/s, cache), HTML helpers, paths |
| `data/merchants.json` | Shop facts: delivery, payment, age rules, checkout |
| `data/recipes/` | One recipe per website |
| `data/catalog/` | Imported products, one file per shop (shipped with the deploy) |
| `docs/` | **[Handover: start here](docs/HANDOVER.md)**, [idea](docs/IDEA.md), [pitch](docs/PITCH.md), [architecture](docs/ARCHITECTURE.md), [build plan](docs/BUILD_PLAN.md), [demo](docs/DEMO.md), [hosting](docs/HOSTING.md), [adding a merchant](docs/ADDING_A_MERCHANT.md), [merchant notes](docs/merchants/) |
| `eval/prompts.json` | Frozen prompts for the before/after test |
| `scripts/` | `smoke.ts` (end-to-end check), `mcp-call.ts` (call one tool from the terminal) |
| `Dockerfile` | Builds the public shop MCP only |

## Run it

Needs Node 22.18 or newer (runs `.ts` directly). Nothing to install.

```bash
node scripts/smoke.ts
```

```bash
PORT=8787 node src/shop/http.ts
```

```bash
node scripts/mcp-call.ts shop:8000vintages search_catalog '{"query":"saperavi qvevri","max_price":50}'
```

```bash
node scripts/mcp-call.ts admin analyze_site '{"url":"https://example.ge"}'
```

```bash
node src/importer/run.ts 8000vintages
```

Local MCP clients (stdio) use a config like this:

```json
{
  "mcpServers": {
    "georgia-admin": { "command": "node", "args": ["/path/to/Agora-Agentic-Commerce/src/admin/server.ts"] },
    "shop-8000vintages": { "command": "node", "args": ["/path/to/Agora-Agentic-Commerce/src/shop/local.ts", "--merchant", "8000vintages"] }
  }
}
```

## Deploy

Google Cloud Run builds the `Dockerfile` straight from this repo, all in the browser. Then add `https://<service-url>/mcp` as a custom MCP connector. Steps in [docs/HOSTING.md](docs/HOSTING.md).

## Status

- ✅ Paste-a-link onboarding (admin MCP), tested on 8000 Vintages and Biblusi.
- ✅ 8000 Vintages fully imported: 1,442 wines, 100% with price, 92% with grape, 91% with vintage, 972 in stock.
- ✅ Biblusi: recipe saved, first 200 items imported.
- ✅ Shop MCP over stdio and HTTP, both passing the official MCP Inspector.
- ✅ Product cards with photos inside the conversation (MCP Apps): the assistant writes its recommendation first, and its 3–5 best picks appear as cards at the end of the reply, with a basket and a checkout (delivery or pickup with each shop's own required details, then payment).
- ✅ Live on Google Cloud Run: `https://agent-ready-georgia-360309906000.europe-west1.run.app/mcp` (deploys on every push to `main`).
- ⬜ Before/after numbers, Biblusi's full catalog, agent payment. See [docs/BUILD_PLAN.md](docs/BUILD_PLAN.md) and [docs/HANDOVER.md](docs/HANDOVER.md).
