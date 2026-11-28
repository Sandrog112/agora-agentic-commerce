# Parnasi: parnasi.ge

Tbilisi bookstore (since 2002): about 15,000 books from many Georgian publishers, plus Russian- and English-language books; fiction, children's and young adult, history, philosophy, art and albums, science, second-hand books, puzzles and gifts.

Onboarded on 28 Nov 2026. Recipe: `data/recipes/parnasi.json`. Profile: `GET /merchants/parnasi`.

## The site

- **Platform:** WooCommerce (WordPress, Woodmart theme) behind Cloudflare. robots.txt allows every crawler.
- **Product data:** JSON-LD on every product page (price, stock, ISBN as SKU, photo, description), plus a details table: ავტორი (author), მთარგმნელი (translator), გამომცემლობა (publisher), ენა (language), გამოცემის წელი (year), გარეკანი (cover), გვერდების რაოდენობა (pages), ISBN.
- **Product URLs:** `/product/<Georgian slug>/` in 15 product sitemaps (`product-sitemap.xml`, `product-sitemap2.xml` … `product-sitemap15.xml`; 14,796 products on 28 Nov). The newest are in the last sitemaps, so the recipe reads them last-first.
- **Categories:** the URL carries none. Genres come from the product block's own classes (`product_cat-<slug>`, read with `page.categories`), mapped to English words (`mxatvruli-literatura` → fiction, `sabavshvo-literatura` → children, `istoria` → history…). Georgian-named categories appear as a term id (`product_cat-21428` = albums). Language and cover give `georgian` / `russian` / `english` and `hardcover` / `paperback`.
- **Catalog language:** mixed. Georgian, plus many Russian and English titles. Russian authors are in Cyrillic ("Стейнбек Дж."); search transliterates Cyrillic.

## Imported (28 Nov 2026): test batch

- **200 newest products** (a test of live checks from the hosted server, because the site is behind Cloudflare like Sulakauri): 124 in stock, 200 with a photo; 5–170 GEL, median 28.
- **Field coverage:** author 98%, publisher 98%, language 100%, ISBN 100%, cover 63%, year 54%, translator 9%.
- **Categories:** books 196, paperback 106, fiction 105, english 99, russian 67, georgian 29, psychology 27, hardcover 18, poetry 15, detective 14, history 14, fantasy 10, philosophy 8, science 6.
- Pages are slow (about 3 s each), so the full catalog is about 4 hours or more at our polite rate.

## Delivery, payment, contact (from the shop's delivery policy, terms and contact pages)

- **Tbilisi:** fee set at checkout; 1–2 working days. Delivered by QuickShipper partner couriers; the buyer picks the service at checkout: express (same day or within 24 hours) or next day (1–2 working days). The courier's fee depends on the address, service and parcel weight and is shown at checkout. The site's banner offers free delivery in 3–5 days on orders over 30 GEL and also over 50 GEL (both are shown; to confirm).
- **Regions of Georgia:** fee set at checkout; 2–5 working days. Intercity delivery by QuickShipper partner couriers; fee set by the courier at checkout (address, weight).
- **Payment:** Bank card (Visa, MasterCard) on the shop's own checkout.
- **Contact:** +995 32 2 25 02 55; Ilia Chavchavadze Ave 22, Tbilisi 0179 (info@parnasi.ge); Mon–Sat 11:00–20:00, Sun 11:00–19:00.
