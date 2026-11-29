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
  <a href="https://modelcontextprotocol.io"><img src="https://img.shields.io/badge/MCP-stdio_%7C_HTTP-ECE6DA?style=flat&logo=modelcontextprotocol&logoColor=black" alt="MCP over stdio and HTTP" /></a>
  <a href="#run-it"><img src="https://img.shields.io/badge/MCP_Inspector-passing-3DA639?style=flat" alt="MCP Inspector passing" /></a>
  <a href="#how-it-works"><img src="https://img.shields.io/badge/MCP_Apps-product_cards-F2A93B?style=flat" alt="MCP Apps product cards" /></a>
  <a href="#how-it-works"><img src="https://img.shields.io/badge/Payments-open_banking_demo-6B5CE7?style=flat" alt="Payments: open banking demo" /></a>
  <br/>
  <a href="#deploy"><img src="https://img.shields.io/badge/Live_on-Google_Cloud_Run-4285F4?style=flat&logo=googlecloud&logoColor=white" alt="Live on Google Cloud Run" /></a>
  <a href="#deploy"><img src="https://img.shields.io/badge/Docker-shop_MCP_only-2496ED?style=flat&logo=docker&logoColor=white" alt="Docker image: shop MCP only" /></a>
  <a href="#the-website"><img src="https://img.shields.io/badge/Website-Next.js_16_%7C_Tailwind_4_%7C_Motion-0B0B0C?style=flat&logo=nextdotjs&logoColor=white" alt="Website: Next.js 16, Tailwind 4, Motion" /></a>
  <a href="https://luma.com/dgf-8sz3"><img src="https://img.shields.io/badge/Made_for-Hack_Days_Georgia_2026-00008C?style=flat&labelColor=06477F" alt="Made for Hack Days Georgia 2026" /></a>
</p>

<p align="center">
  <a href="#how-it-works">How it works</a> ·
  <a href="#the-website">The website</a> ·
  <a href="#repository-layout">Layout</a> ·
  <a href="#run-it">Run it</a> ·
  <a href="#deploy">Deploy</a>
</p>

<p align="center">
  <img src="docs/images/website-hero.gif" width="100%" alt="Agora's website: an assistant answers a gift request with product cards from Georgian shops, then the buyer adds the top pick to the basket, checks out with delivery and pays in their bank app" />
  <br/>
  <sub><i>Agora's website: one conversation from question to paid order — the answer, product cards, the basket, checkout with delivery, and payment in the buyer's bank app.</i></sub>
</p>

---

## How it works

<p align="center">
  <img src="docs/images/how-it-works.svg" width="100%" alt="The operator asks the private admin MCP to make 8000vintages.ge agent-ready. The admin MCP (analyze_site, read_page, save_merchant, save_recipe, test_recipe, start_import, import_status, get_connection, list_merchants) writes a recipe; the importer follows it, reading product markup, a Shopify feed or page patterns, to build the catalog; the public shop MCP (search_catalog, get_product, get_merchant, check_availability, show_products, create_checkout, start_payment, get_payment_status) serves it to the buyer's assistant as text and product cards, and the order is finished by a bank payment (demo), on the shop's own page, or with a WhatsApp order." />
</p>

<details>
<summary>Plain-text diagram</summary>

```
 OPERATOR                                   THIS REPO                                    BUYER'S ASSISTANT
 "make 8000vintages.ge agent-ready" ─► admin MCP ─► recipe ─► importer ─► catalog ─► shop MCP (public)
                                        analyze_site    (where products are,        search_catalog
                                        read_page        how to read them:          get_product
                                        save_merchant    product markup,            get_merchant
                                        save_recipe      a Shopify feed,            check_availability
                                        test_recipe      or page patterns)          show_products      ─► product cards in the chat
                                        start_import                                create_checkout    ─► shop's own page · WhatsApp order
                                        import_status                               start_payment      ─► bank payment (demo)
                                        get_connection                              get_payment_status
                                        list_merchants
```

</details>

<table>
<tr>
<td width="50%" valign="top">

**Admin MCP** &nbsp;![private](https://img.shields.io/badge/private-161618?style=flat-square) &nbsp;`src/admin/`

The onboarding tools. Paste a link; the tools study the site, write a recipe, test it, import every product page, and return the connection details. They write data and fetch any website, so they run only on the operator's machine.

</td>
<td width="50%" valign="top">

**Shop MCP** &nbsp;![public](https://img.shields.io/badge/public-F2A93B?style=flat-square) &nbsp;`src/shop/`

What buyers' assistants connect to, under the name **Agora**. One per merchant (`/m/<merchant>/mcp`) or all merchants together (`/mcp`). The assistant answers first, then shows its 3–5 best picks as cards with a basket and checkout; prices and stock are re-checked on the shop's own page. Deployed to Google Cloud Run from the `Dockerfile`, which ships only this part.

</td>
</tr>
</table>

<details>
<summary><b>The eight buyer tools</b> (shop MCP)</summary>

<br/>

| Tool | What it does |
|---|---|
| `search_catalog` | Searches every shop at once, in English or Georgian (either script; Russian letters too) with small typos, plus filters, sorting and facets. Text for the assistant |
| `get_product` | Everything about one product: attributes, photos, description and its page on the shop's site |
| `get_merchant` | A shop's delivery prices and times, payment, age rules, contact and policies |
| `check_availability` | Re-reads the shop's own page now: current price and stock, compared with the catalog |
| `show_products` | The 3–5 best picks as **product cards** with a basket, at the end of the answer (MCP Apps) |
| `create_checkout` | One order per shop: items checked live, delivery or pickup, the details the shop's checkout asks for, totals, and how to finish: payment, the shop's own pages, or a ready-written WhatsApp order |
| `start_payment` | Pays one shop from the buyer's bank account (open banking): the buyer picks a bank and approves there. Test bank only |
| `get_payment_status` | Awaiting approval, paid, or failed and why |

</details>

<details>
<summary><b>The nine onboarding tools</b> (admin MCP)</summary>

<br/>

| Step | Tool | What it does |
|:-:|---|---|
| 1 | `analyze_site` | Studies the site: robots.txt, sitemap, URL structure, a sample of pages (product markup? which spec labels?) and policy pages. Returns the evidence and a draft recipe |
| 2 | `read_page` → `save_merchant` | Reads the delivery, terms and payment pages (or a product page's raw HTML, to write page patterns) and saves the shop's facts |
| 3 | `save_recipe` | Saves the corrected recipe: where product pages are and how to read them |
| 4 | `test_recipe` | Dry run on an evenly spread sample, with field coverage, to compare with the live pages |
| 5 | `start_import` → `import_status` | Imports every product page in the background, about one page per second |
| 6 | `get_connection` | How a buyer's assistant connects to this shop's MCP and to the all-shops MCP |
| | `list_merchants` | Every merchant: recipe, products in the catalog, latest import |

</details>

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
| `src/shop/` | **Public** shop MCP: `tools.ts` (the eight buyer tools), `spec.ts` (one shop or all), `search.ts` (search across languages, scripts and typos), `checkout.ts` (delivery or pickup, totals, how to finish), `live.ts` (live price and stock checks), `view.ts` + `view.html` (product cards and checkout shown in the chat), `brand.ts` (Agora's icon), `http.ts` (HTTP server for Cloud Run), `local.ts` (stdio, for local clients) |
| `src/pay/` | Paying a shop from the buyer's bank account (open banking), in test mode: signed checkouts and orders (`orders.ts`), our payment pages (`pages.ts`, `demo-pages.ts`), the banks behind one interface (`banks.ts`) with a NextGenPSD2 client (`psd2.ts`), the test bank (`bank.ts`, `bank-pages.ts`), settings (`config.ts`), storage (`store.ts`), IBANs (`iban.ts`) |
| `src/admin/` | **Private** admin MCP: `server.ts` (onboarding tools), `analyze.ts` (site analysis and draft recipe) |
| `src/importer/` | Recipe-driven importer (`recipe.ts`), Shopify feed reader (`shopify.ts`), background jobs (`jobs.ts`), terminal runner (`run.ts`) |
| `src/catalog/` | The catalog format (`schema.ts`, the contract), file storage (`store.ts`), field vocabularies (`vocab.ts`), merchant profiles (`profiles.ts`) |
| `src/mcp/` | Shared MCP protocol code: JSON-RPC handling (`rpc.ts`), stdio transport (`stdio.ts`) |
| `src/lib/` | Polite fetcher (robots.txt, 1 request/s, cache), HTML helpers, paths |
| `data/merchants.json` | Shop facts: delivery, pickup, payment, age rules, checkout details, contacts and policies |
| `data/recipes/` | One recipe per website |
| `data/catalog/` | Imported products, one file per shop (shipped with the deploy) |
| `data/vocab/` | Field vocabularies in English and Georgian (`flowers.json`, `sweets.json`) that tag products and widen search |
| `data/profiles.json` | Merchant profiles, built by `scripts/profiles.ts` and served at `/merchants` |
| `data/payments.json` | Payment mode (`sandbox` or `off`), the demo banks and the test accounts |
| `app/` | **Agora website**: static Next.js site, one page for shoppers and merchants ([app/README.md](app/README.md)) |
| `docs/` | **[Handover: start here](docs/HANDOVER.md)**, [idea](docs/IDEA.md), [pitch](docs/PITCH.md), [architecture](docs/ARCHITECTURE.md), [build plan](docs/BUILD_PLAN.md), [demo](docs/DEMO.md), [hosting](docs/HOSTING.md), [payments](docs/PAYMENTS.md), [adding a merchant](docs/ADDING_A_MERCHANT.md), [onboarding flow](docs/ONBOARDING_FLOW.md), [merchant targets](docs/MERCHANT_TARGETS.md), [buyer test prompts](docs/BUYER_TEST_PROMPTS.md), [merchant notes](docs/merchants/) |
| `eval/prompts.json` | Frozen prompts for the before/after test |
| `scripts/` | `smoke.ts` (end-to-end check; `--live` also re-checks the shops' pages), `mcp-call.ts` (call one tool from the terminal), `tag.ts` (re-tag catalogs without fetching), `profiles.ts` (build merchant profiles), `view-harness.html` (test page for the product view) |
| `Dockerfile` | Builds the public shop MCP only, with the payment pages and the importer's page reader for live checks |

---

## Run it

> [!NOTE]
> Needs Node 22.18 or newer (runs `.ts` directly). Nothing to install.

```bash
# End-to-end check (add --live to also re-check prices on the shops' own pages)
node scripts/smoke.ts

# Public shop MCP over HTTP
PORT=8787 node src/shop/http.ts

# Shop MCP over stdio: all shops, or one shop
node src/shop/local.ts
node src/shop/local.ts --merchant 8000vintages

# Call one tool from the terminal: a shop tool…
node scripts/mcp-call.ts shop:8000vintages search_catalog '{"query":"saperavi qvevri","max_price":50}'

# …or an admin tool
node scripts/mcp-call.ts admin analyze_site '{"url":"https://example.ge"}'

# Run the importer for one merchant
node src/importer/run.ts 8000vintages

# Re-tag catalogs after editing a vocabulary or a recipe's category rules (no fetching)
node scripts/tag.ts

# Rebuild the merchant profiles (data/profiles.json)
node scripts/profiles.ts
```

The common ones are also npm scripts: `npm run smoke`, `npm run serve`, `npm run shop`, `npm run admin`, `npm run import -- <merchant>`, and `npm run inspect:shop` / `npm run inspect:admin` for the MCP Inspector.

### Local MCP clients

Local MCP clients (stdio) use a config like this:

```json
{
  "mcpServers": {
    "georgia-admin": { "command": "node", "args": ["/path/to/agora-agentic-commerce/src/admin/server.ts"] },
    "shop-8000vintages": { "command": "node", "args": ["/path/to/agora-agentic-commerce/src/shop/local.ts", "--merchant", "8000vintages"] }
  }
}
```

---

## Deploy

Google Cloud Run builds the `Dockerfile` straight from this repo, all in the browser. Then add `https://<service-url>/mcp` as a custom MCP connector. Steps in [docs/HOSTING.md](docs/HOSTING.md).

> [!TIP]
> **Live now:** `https://agent-ready-georgia-360309906000.europe-west1.run.app/mcp` — deploys on every push to `main`.

| Address | Serves |
|---|---|
| `/mcp` | All shops |
| `/m/<merchant>/mcp` | One shop |
| `/health` | Status and catalog sizes |
| `/merchants`, `/merchants/<id>` | Merchant profiles |
| `/pay/<order>` | The payment pages (when payments are on) |
| `/` | A page with connect instructions |

> [!NOTE]
> Test payments keep their state on the instance: set **maximum instances = 1** and a **`PAY_SECRET`** variable on the Cloud Run service. Details in [docs/HOSTING.md](docs/HOSTING.md).

---

<p align="center">
  <a href="https://luma.com/dgf-8sz3"><img src="docs/images/hack-days-georgia-2026.png" width="96" alt="Hack Days Georgia 2026" /></a>
  &nbsp;&nbsp;
  <a href="https://dgfi.io"><img src="docs/images/dgfi.png" width="96" alt="DGFI" /></a>
</p>

<p align="center">
  <sub>Made for <a href="https://luma.com/dgf-8sz3"><b>Hack Days Georgia 2026</b></a>, the 48-hour hackathon by <a href="https://dgfi.io"><b>DGFI</b></a> · 27–29 November 2026 · Tbilisi</sub>
  <br/>
  <sub>Shop names, logos, products, prices and photos belong to the shops shown and come from their own websites.</sub>
</p>
