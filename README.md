<p align="center">
  <img src="app/src/app/icon.svg" width="72" alt="Agora" />
</p>

<h1 align="center">Agent-Ready Georgia</h1>

<p align="center">
  <b>Paste a Georgian shop's website into the onboarding tool, and it becomes an MCP server that any shopping assistant can search and buy from.</b><br/>
  The shop changes nothing.
</p>

<p align="center">
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/Node.js-22.18+-5FA04E?style=flat&logo=nodedotjs&logoColor=white" alt="Node.js 22.18+" /></a>
  <a href="#run-it"><img src="https://img.shields.io/badge/TypeScript-runs_directly-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript, run directly" /></a>
  <a href="#run-it"><img src="https://img.shields.io/badge/dependencies-none-3DA639?style=flat" alt="No dependencies" /></a>
  <a href="https://modelcontextprotocol.io"><img src="https://img.shields.io/badge/MCP-stdio_%7C_HTTP-ECE6DA?style=flat&logo=modelcontextprotocol&logoColor=black" alt="MCP over stdio and HTTP" /></a>
  <a href="#status"><img src="https://img.shields.io/badge/MCP_Inspector-passing-3DA639?style=flat" alt="MCP Inspector passing" /></a>
  <a href="#status"><img src="https://img.shields.io/badge/MCP_Apps-product_cards-F2A93B?style=flat" alt="MCP Apps product cards" /></a>
  <br/>
  <a href="#deploy"><img src="https://img.shields.io/badge/Live_on-Google_Cloud_Run-4285F4?style=flat&logo=googlecloud&logoColor=white" alt="Live on Google Cloud Run" /></a>
  <a href="#deploy"><img src="https://img.shields.io/badge/Docker-shop_MCP_only-2496ED?style=flat&logo=docker&logoColor=white" alt="Docker image: shop MCP only" /></a>
  <a href="#the-website"><img src="https://img.shields.io/badge/Website-Next.js_16_%7C_Tailwind_4_%7C_Motion-0B0B0C?style=flat&logo=nextdotjs&logoColor=white" alt="Website: Next.js 16, Tailwind 4, Motion" /></a>
</p>

<p align="center">
  <a href="#merchants-so-far">Merchants</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#the-website">The website</a> ·
  <a href="#repository-layout">Layout</a> ·
  <a href="#run-it">Run it</a> ·
  <a href="#deploy">Deploy</a> ·
  <a href="#status">Status</a> ·
  <a href="#documentation">Docs</a>
</p>

<p align="center">
  <img src="docs/images/website-hero.gif" width="100%" alt="Agora's website: an assistant answers a gift request with product cards from Georgian shops, then the buyer adds the top pick to the basket, checks out with delivery and pays in their bank app" />
  <br/>
  <sub><i>Agora's website: one conversation from question to paid order — the answer, product cards, the basket, checkout with delivery, and payment in the buyer's bank app.</i></sub>
</p>

---

## Merchants so far

| | Shop | Sells | Website | Imported |
|:-:|:--|:--|:--|:--|
| <img src="docs/images/shop-8000vintages.png" width="84" alt="8000 Vintages logo" /> | **8000 Vintages** | wine | [8000vintages.ge](https://8000vintages.ge) | 1,442 wines |
| <img src="docs/images/shop-biblusi.png" width="84" alt="Biblusi logo" /> | **Biblusi** | books, toys and stationery | [biblusi.ge](https://biblusi.ge) | first 200 items |

**8000 Vintages, fully imported** &nbsp;
![wines](https://img.shields.io/badge/wines-1%2C442-F2A93B?style=flat-square&labelColor=161618)
![price](https://img.shields.io/badge/with_price-100%25-F2A93B?style=flat-square&labelColor=161618)
![grape](https://img.shields.io/badge/with_grape-92%25-F2A93B?style=flat-square&labelColor=161618)
![vintage](https://img.shields.io/badge/with_vintage-91%25-F2A93B?style=flat-square&labelColor=161618)
![stock](https://img.shields.io/badge/in_stock-972-F2A93B?style=flat-square&labelColor=161618)

---

## How it works

<p align="center">
  <img src="docs/images/how-it-works.svg" width="100%" alt="The operator asks the private admin MCP to make 8000vintages.ge agent-ready. The admin MCP (analyze_site, read_page, save_merchant, save_recipe, test_recipe, start_import, get_connection) writes a recipe; the importer follows it to build the catalog; the public shop MCP (search_catalog, get_product, get_merchant, create_checkout) serves it to the buyer's assistant, and create_checkout leads to the shop's own page." />
</p>

<details>
<summary>Plain-text diagram</summary>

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

</details>

<table>
<tr>
<td width="50%" valign="top">

**Admin MCP** &nbsp;![private](https://img.shields.io/badge/private-161618?style=flat-square) &nbsp;`src/admin/`

The onboarding tools. Paste a link; the tools study the site, write a recipe, test it, import every product page, and return the connection details.

</td>
<td width="50%" valign="top">

**Shop MCP** &nbsp;![public](https://img.shields.io/badge/public-F2A93B?style=flat-square) &nbsp;`src/shop/`

What buyers' assistants connect to. One per merchant (`/m/<merchant>/mcp`) or all merchants together (`/mcp`). Deployed to Google Cloud Run from the `Dockerfile`, which ships only this part.

</td>
</tr>
</table>

---

## The website

[`app/`](app/) holds the website for **Agora**, the name buyers see: it is also the title the shop MCP gives itself. It is a static, front-end-only site (Next.js 16, Tailwind CSS 4, Motion, Lucide icons) with no backend and no API calls. Everything is on one page, in two halves: **for shoppers** (how it works, compare, connect, FAQ), then **for merchants** on its own warmer background (onboarding, reports, pricing, sign-up form, FAQ).

### For shoppers

<p align="center">
  <img src="docs/images/website-how-it-works.png" width="100%" alt="How it works: you ask your assistant, it searches Agora's shops, you order right in the chat" />
  <br/>
  <sub><i>Three steps, no new app — you ask your assistant, it searches Agora's shops, and you order right in the chat.</i></sub>
</p>

<p align="center">
  <img src="docs/images/website-compare.png" width="100%" alt="Without vs with Agora: the same wine question answered from a web search on the left and from every shop on Agora on the right" />
  <br/>
  <sub><i>Without vs with Agora — the same question, answered from a web search (left) and from every shop on Agora at once (right).</i></sub>
</p>

<table>
<tr>
<td width="50%" valign="top" align="center">
  <img src="docs/images/website-connect.png" alt="Connect your assistant: Add to Claude, or four steps by hand, with the connector URL ready to copy" />
  <br/>
  <sub><i>Connect your assistant — Add to Claude in one click, or four steps by hand, with the connector URL ready to copy.</i></sub>
</td>
<td width="50%" valign="top" align="center">
  <img src="docs/images/website-phones.png" alt="The website on a phone: the top of the page, the picks with one in the basket, and the bank's approval screen" />
  <br/>
  <sub><i>On a phone — the same conversation, from the picks to the bank's approval screen.</i></sub>
</td>
</tr>
</table>

### For merchants

<table>
<tr>
<td width="50%" valign="top" align="center">
  <img src="docs/images/website-merchants.png" alt="Make your shop agent-ready" />
  <br/>
  <sub><i>Make your shop agent-ready — Agora reads the website a shop already has.</i></sub>
</td>
<td width="50%" valign="top" align="center">
  <img src="docs/images/website-onboarding.png" alt="From a link to live: paste your link, we import your catalog, you're live, always checked" />
  <br/>
  <sub><i>From a link to live — paste the link, the catalog is imported, and every order is checked first.</i></sub>
</td>
</tr>
<tr>
<td width="50%" valign="top" align="center">
  <img src="docs/images/website-inside.png" alt="Your shop, the way buyers see it: product cards with exact prices inside the assistant" />
  <br/>
  <sub><i>Inside the assistant — the shop's products with exact prices, delivery terms and a link to its own page.</i></sub>
</td>
<td width="50%" valign="top" align="center">
  <img src="docs/images/website-reports.png" alt="The visibility report for merchants" />
  <br/>
  <sub><i>The visibility report for merchants (placeholder numbers).</i></sub>
</td>
</tr>
</table>

### Dark and light

<p align="center">
  <img src="docs/images/website-themes.png" width="100%" alt="The hero of the website split diagonally between the dark theme and the light theme" />
  <br/>
  <sub><i>Dark is the default; the toggle in the header switches to light, and the choice is remembered.</i></sub>
</p>

<details>
<summary><b>Run the website locally</b></summary>

<br/>

Needs Node.js 20.9 or newer.

```bash
cd app
npm install
npm run dev          # development server with hot reload → http://localhost:3000
```

```bash
npm run build        # writes the static site to out/
npm start            # serves out/ → http://localhost:3000
```

Where the content lives, the brand, accessibility and the placeholders to replace before launch: [app/README.md](app/README.md).

</details>

---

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
| `app/` | **Agora website**: static Next.js site, one page for shoppers and merchants ([app/README.md](app/README.md)) |
| `docs/` | **[Handover: start here](docs/HANDOVER.md)**, [idea](docs/IDEA.md), [pitch](docs/PITCH.md), [architecture](docs/ARCHITECTURE.md), [build plan](docs/BUILD_PLAN.md), [demo](docs/DEMO.md), [hosting](docs/HOSTING.md), [adding a merchant](docs/ADDING_A_MERCHANT.md), [merchant notes](docs/merchants/) |
| `eval/prompts.json` | Frozen prompts for the before/after test |
| `scripts/` | `smoke.ts` (end-to-end check), `mcp-call.ts` (call one tool from the terminal) |
| `Dockerfile` | Builds the public shop MCP only |

---

## Run it

> [!NOTE]
> Needs Node 22.18 or newer (runs `.ts` directly). Nothing to install.

```bash
# End-to-end check
node scripts/smoke.ts

# Public shop MCP over HTTP
PORT=8787 node src/shop/http.ts

# Call one tool from the terminal: a shop tool…
node scripts/mcp-call.ts shop:8000vintages search_catalog '{"query":"saperavi qvevri","max_price":50}'

# …or an admin tool
node scripts/mcp-call.ts admin analyze_site '{"url":"https://example.ge"}'

# Run the importer for one merchant
node src/importer/run.ts 8000vintages
```

### Local MCP clients

Local MCP clients (stdio) use a config like this:

```json
{
  "mcpServers": {
    "georgia-admin": { "command": "node", "args": ["/path/to/agent-ready-georgia/src/admin/server.ts"] },
    "shop-8000vintages": { "command": "node", "args": ["/path/to/agent-ready-georgia/src/shop/local.ts", "--merchant", "8000vintages"] }
  }
}
```

---

## Deploy

Google Cloud Run builds the `Dockerfile` straight from this repo, all in the browser. Then add `https://<service-url>/mcp` as a custom MCP connector. Steps in [docs/HOSTING.md](docs/HOSTING.md).

> [!TIP]
> **Live now:** `https://agent-ready-georgia-360309906000.europe-west1.run.app/mcp` — deploys on every push to `main`.

---

## Status

- ✅ Paste-a-link onboarding (admin MCP), tested on 8000 Vintages and Biblusi.
- ✅ 8000 Vintages fully imported: 1,442 wines, 100% with price, 92% with grape, 91% with vintage, 972 in stock.
- ✅ Biblusi: recipe saved, first 200 items imported.
- ✅ Shop MCP over stdio and HTTP, both passing the official MCP Inspector.
- ✅ Product cards with photos inside the conversation (MCP Apps): the assistant writes its recommendation first, and its 3–5 best picks appear as cards at the end of the reply, with a basket and a checkout (delivery or pickup with each shop's own required details, then payment).
- ✅ Live on Google Cloud Run: `https://agent-ready-georgia-360309906000.europe-west1.run.app/mcp` (deploys on every push to `main`).
- ⬜ Before/after numbers, Biblusi's full catalog, agent payment. See [docs/BUILD_PLAN.md](docs/BUILD_PLAN.md) and [docs/HANDOVER.md](docs/HANDOVER.md).

---

## Documentation

| | |
|---|---|
| [**Handover: start here**](docs/HANDOVER.md) | Everything built so far, how it works, where it lives, and what's next |
| [**Idea**](docs/IDEA.md) | The idea in one line and in full: the team's working version |
| [**Pitch**](docs/PITCH.md) | The idea in plain words, for judges, the submission form and the stage |
| [**Architecture**](docs/ARCHITECTURE.md) | How the admin MCP, the data and the shop MCP fit together, and the code layout |
| [**Build plan**](docs/BUILD_PLAN.md) | The milestones, each ending with something you can show |
| [**Demo**](docs/DEMO.md) | Demo and testing, including the 2.5-minute demo |
| [**Hosting**](docs/HOSTING.md) | Publishing the shop MCP on Google Cloud Run |
| [**Adding a merchant**](docs/ADDING_A_MERCHANT.md) | The normal way: paste the link |
| [Merchant notes](docs/merchants/) | One page of notes per merchant |
| [Website](app/README.md) | Running the Agora website, where its content lives, and its brand |

---

<p align="center">
  <img src="app/src/app/icon.svg" width="28" alt="" />
  <br/>
  <sub>Shop names, logos, products, prices and photos belong to the shops shown and come from their own websites.</sub>
</p>
