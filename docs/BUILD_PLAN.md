# Build plan

Tick boxes as you go. Each milestone ends with something you can show.

## M0 — Skeleton ✅

- [x] Polite fetcher (robots.txt, 1 request/s, cache)
- [x] Catalog format + file store
- [x] Shop MCP over stdio with 4 tools; per-merchant or all shops
- [x] Smoke test (`node scripts/smoke.ts`)

## M0.5 — Paste a link → MCP ✅

- [x] Admin MCP (`src/admin/server.ts`): analyze_site, read_page, save_merchant, save_recipe, test_recipe, start_import, import_status, get_connection, list_merchants
- [x] Generic recipe importer (no site-specific code) + background jobs with progress
- [x] 8000 Vintages onboarded through the admin tools: recipe saved, 1,942 product URLs, test sample 100% price/stock/grape
- [x] Biblusi onboarded through the admin flow in a live session: recipe with `discovery.listing` (its sitemap's product URLs are malformed), first 200 items imported
- [x] Search: weighted ranking + attribute filters (`{"vintage": "<=2020"}`)
- [x] Both servers pass the official MCP Inspector

## M1 — Full imports, clean data

- [x] 8000 Vintages: full import. About a quarter of sitemap URLs are 404 (removed wines); counted, not fixed.
- [ ] Biblusi: full import (raise `discovery.listing.max_pages` to 900, ~6 h at 1 page/s).
- [x] Biblusi: details table. `cover: "660"` was the shop's own page, not our bug; the importer never takes a known label as a value.
- [x] Biblusi: category. The shop also sells toys and stationery, so `category.by_attribute` gives `books` (978/979 ISBN, publisher or book language) or `other`.
- [ ] Biblusi: author (only the text of a `/author/<id>` link; the recipe can't read it yet).
- [ ] A quick report: products imported, % with price, % with stock, % with each attribute.

**Done when:** both catalogs are complete and the report numbers are on a slide.

## M2 — Test with a shopping assistant

- [ ] Connect the shop MCP to an assistant (hosted URL, see `docs/HOSTING.md`) and try every prompt in `eval/prompts.json`.
- [ ] Improve tool descriptions where the assistant picks the wrong tool or filter.
- [ ] Handle Georgian ↔ English in search (see M5).
- [ ] Run the **baseline**: the same prompts in an assistant with web browsing and no MCP. Record time, items found, wrong facts, whether it reached a product link.

**Done when:** the "after" beats the "before" on every prompt, and you have the numbers.

## M3 — Storage and freshness

- [ ] Move the catalog to SQLite (one file, `data/catalog.db`) if search gets slow.
- [ ] `npm run refresh`: re-import every shop; mark products not seen this run as gone.
- [ ] Faster refresh from category/listing pages (price and stock) instead of every product page.
- [ ] Block list for shops that opt out.

## M4 — Host it

- [x] The same tools over Streamable HTTP (`src/shop/http.ts`, no dependencies). Passes the MCP Inspector over HTTP.
- [x] Routes: `/mcp` (all shops) and `/m/<merchant>/mcp` (one shop), plus `/health` and `/`.
- [x] `Dockerfile` that ships only the public shop server + catalog.
- [x] Private GitHub repo.
- [ ] Google Cloud Run service from the repo (browser only, see `docs/HOSTING.md`), then add the URL as a custom connector.
- [ ] Test from a second account or a phone: "it works for anyone, not just my laptop".

**Done when:** a judge can paste the URL into their own assistant and search wine.

## M5 — Language and smarts

- [ ] Biblusi: `title_en` and English categories, translated at import time and marked `source.method: "inferred"`.
- [ ] Wine: normalise grape and region spellings (Saperavi/საფერავი, Kakheti/კახეთი).
- [ ] Read product pages that have no structured data, on one more site, to show the approach generalises.

## M6 — Demo

- [ ] Final before/after run: 3 times each prompt, all results kept.
- [ ] Rehearse `docs/DEMO.md`. Record a backup video.

## Later (roadmap slide)

- Add-to-cart links (check with each shop), then the assistant placing the order itself
- Shops claim their listing; order notifications
- Self-serve onboarding for shop owners
- Instagram and Telegram shops
- The admin tools over HTTP, behind a login
