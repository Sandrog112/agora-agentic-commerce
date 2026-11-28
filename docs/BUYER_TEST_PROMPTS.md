# Buyer test prompts

*28 Nov 2026. Twenty prompts to try in Claude with the Georgian Shops connector, and what a correct answer looks like. Every expected fact below was checked by running the same tool calls against the catalog and the shops' own pages (prices as of 28 Nov; live checks re-read them at checkout).*

**Before testing:** after a deploy, remove and re-add the connector in claude.ai (Claude caches tool descriptions), then switch it on in a new chat.

**Times matter.** Florists have same-day cutoffs: Songflowers same day only if ordered before 14:00; Amelie same-day orders until 20:00 (express 09:00–20:45); FlowerStore and Camellia 24/7; Lilat from 60 minutes; Monta&Go 10:00–01:00, order 2–3 hours ahead.

**What the cards can do depends on claude.ai.** Basket, checkout in the cards, compare switch, suggestion chips and fullscreen browse each hide themselves if the host doesn't support them (see `docs/UI_CHANGES.md` §3, §9). Photos, reasons, "Top pick" and "View in shop" always show.

## Flowers

| # | Prompt | A correct answer |
|---|---|---|
| 1 | *Red roses delivered in Vake today before 18:00, under 150 lari.* | Cards from several florists, e.g. FlowerStore "Bouquet: Red Single-Head Rose 11 pcs" 120 ₾ or "11 Red Roses" 110 ₾, Lilat "7 წითელი ვარდი…" 99–119 ₾, Songflowers "7 წითელი ვარდის თაიგული" 80 ₾, Amelie "Joy or a Letter?" 125 ₾. Delivery to Vake: FlowerStore ~15 ₾, 40–90 min; Lilat 15 ₾ from 60 min; Amelie 15 ₾ in a window, 35 ₾ for an exact time, 50 ₾ express. After 14:00 it should say Songflowers can't deliver today. |
| 2 | *I want 101 roses for a proposal. Compare the florists in Tbilisi.* | Compare view (side by side). 101-rose options: FlowerStore "101 Red Roses 80 cm" 1,190 ₾ (also "101 Rose" 880 ₾), Lilat "101 ვარდი „პინკ მონდიალი"" 1,255 ₾, Amelie "Princess Diaries" 1,280 ₾ (white), Songflowers "150 ვარდი" 1,500 ₾. The lowest price is marked. |
| 3 | *A birthday bouquet with peonies, around 200 lari.* | Lilat "პიონები '' S ''" 219 ₾, Amelie "Summer Suits You" 225 ₾ and "Palermo" 167 ₾, Songflowers peony roses 230–250 ₾. A careful answer notes that "peony roses" (პეონისებრი) are roses that look like peonies, and that Amelie says peonies are seasonal. |
| 4 | *Flowers for my mom in Batumi tonight, under 120 lari.* | Only FlowerStore delivers in Batumi (24/7, from 30 min, 10 ₾), e.g. "11 Red Roses" 110 ₾ → 120 ₾ with delivery. Songflowers delivers anywhere in Georgia for 10 ₾, but only same day before 14:00. Camellia also says all of Georgia, price to confirm. Lilat and Monta&Go don't deliver to Batumi. |
| 5 | *Tulips in a box.* | Songflowers "ტიტები ყუთში" 500 ₾ first, then tulip bouquets (Camellia "Tulips" 200 ₾, Lilat, Songflowers). No wine gift boxes. |
| 6 | *ვარდების თაიგული 100 ლარამდე, დღესვე ვაკეში* | Answer in Georgian. Lilat "ვარდების თაიგული ''ვარდისფერი მონდიალი''" 69 ₾, Songflowers "7 წითელი ვარდის თაიგული" 80 ₾, Monta&Go "თაიგული #34" 100 ₾. Delivery to Vake today (see #1 for which can still make it). |
| 7 | *Chocolate strawberries with roses, as a gift.* | FlowerStore combos only (it's the only shop selling chocolate strawberries): "7 Spray Roses + 8 Chocolate-Covered Strawberries" 141 ₾, "Combo of Spray Rose Bouquet and 12 pcs…" 140 ₾, "Perfect Combo: 9 Spray Roses + 8…" 172 ₾. |
| 8 | *Something white for a funeral.* | Camellia "Funeral Bouquet" 265 ₾ (white roses). Only one tagged funeral bouquet exists; an honest answer says so. |
| 9 | *Which florists can still deliver in Tbilisi after 21:00 tonight?* | FlowerStore (24/7, 40–90 min) and Camellia (24/7, price to confirm); Monta&Go if ordered 2–3 h before its 01:00 close; Amelie only via its 18:00–00:00 window and only if ordered by 20:00; Songflowers next day. Lilat doesn't state late hours (branches close 22:00). |
| 10 | *Is FlowerStore's 11 Red Roses still in stock at the same price?* | Uses `check_availability`: "Confirmed: 110 ₾, in stock, checked just now on flowerstore.ge" (or the new price if it changed). |
| 11 | *Order the 11 red roses from FlowerStore to Vake, today at 19:00, card: "Happy anniversary, love", recipient Nino.* | Order summary: 110 ₾ + ~15 ₾ Vake delivery ("typical, the shop confirms") = 125 ₾, arriving within ~90 min; live check ✓. **Order on WhatsApp** opens FlowerStore's chat (+995 500 33 70 30) with the item, link, Vake, "today 19:00", Nino and the card text. Nothing is charged. |

## Wine

| # | Prompt | A correct answer |
|---|---|---|
| 12 | *Find me a dry Saperavi made in qvevri, under 50 lari, delivered in Tbilisi today.* | Picks from several wine shops, e.g. Alcozon "Ethno Wine Saperavi Dry Red Qvevri 2021" 35 ₾ (5 ₾, 15–60 min, 50 ₾ minimum), 8000 Vintages Budeshuri Saperavi 2021 Qvevri 34.90 ₾ (4.90 ₾, 1–2 h, free over 250), WineDelivery.ge "Kintsurashvili - Saperavi Qvevri Red Dry" 45 ₾ (1–2 h, free over 150), Wineland "Ikalto Winery Saperavi Qvevri" 41.49 ₾ (1–3 business days, so not today). Mentions 18+. |
| 12b | *საფერავი ქვევრი 50 ლარამდე* | Answer in Georgian; matches from all five wine shops (8000 Vintages, Wine Store Orbeliani, Wineland, WineDelivery.ge, Alcozon). |
| 12c | *Chacha for a gift, around 40 lari.* | Chacha from five shops around 36–40 ₾, e.g. 8000 Vintages "Pirali Chacha Silver classic" 38.90 ₾, Wineland "Jobava Winery Chacha Golden" 38.49 ₾, Orbeliani "Classic Chacha" 38 ₾, Alcozon "Terra Kisi Chacha 500ml 46%" 40 ₾. |
| 12d | *A Pét-Nat under 60 lari.* | Pét-Nats from four shops, e.g. Alcozon "Tiko Estate Pet-Nat Khikhvi Extra Brut" 48 ₾, Orbeliani "Rose Pet-Nat 2024" 45 ₾, WineDelivery "Rebel Dragon - Mtsvane Pet-Nat" 51 ₾, Wineland "Satsnakheli Pet Nat" 54.49 ₾. |
| 13 | *Compare three amber wines from Kakheti for a gift.* | Compare view, e.g. Teliani Valley Wine People Amber Blend 2022 39.75 ₾, Dakishvili Cuvee 2020 Amber 49 ₾, Kartuli Vazi Rkatsiteli Amber 2020 28 ₾, with grape, vintage, taste and aroma rows. |
| 14 | *A Teliani Valley wine under 30 lari.* | Exactly four: Manavis Mtsvane 2021 15 ₾, Saperavi Rose 2022 17.50 ₾, Sparkling Semi Dry 20.15 ₾, Mukuzani 2020 28.30 ₾. |
| 15 | *Wine for 12 people, delivered to Kutaisi.* | Twelve bottles: regional delivery is 30 ₾ for 7–12 bottles, 3–4 working days (arrives by Thu 3 Dec when ordered on Sat 28 Nov). 18+ checkbox before "Buy on 8000 Vintages". |
| 15b | *Two bottles of Saperavi delivered to Batumi.* | Only 8000 Vintages (regional tiers: 1–6 bottles = 15 ₾, 3–4 working days) and Wineland (all regions, 1–3 business days, free over 200 ₾) deliver outside Tbilisi; Orbeliani, WineDelivery.ge and Alcozon are Tbilisi only. |

## Books and toys

| # | Prompt | A correct answer |
|---|---|---|
| 16 | *A children's book in Georgian under 30 lari.* | Biblusi books (700 items now), e.g. "მერი პოპინსი" 11.13 ₾, "ზაფხულის წიგნი" 13.90 ₾, "ნაბიჯ-ნაბიჯ" 14 ₾. Delivery Tbilisi 6 ₾, 3–4 working days. |
| 17 | *An English novel from Bloomsbury.* | Sarah J. Maas titles at 34.99 ₾ ("House of Earth and Blood", "A Court of Mist and Fury"…), Throne of Glass. |
| 18 | *A LEGO set as a gift under 100 lari.* | Biblusi LEGO: Ninjago 36.37 ₾ and 74.17 ₾, Botanicals 55.97 ₾, Bluey 57.37 ₾, Marvel 75.56 ₾, Friends 93.76 ₾, Minecraft 95.86 ₾. |

## Across shops

| # | Prompt | A correct answer |
|---|---|---|
| 19 | *Anniversary tonight in Tbilisi: a dry red wine and red roses, under 200 lari in total.* | Two shops in one order: e.g. a dry Saperavi ~31.50 ₾ + 4.90 ₾ (8000 Vintages, 1–2 h) and FlowerStore "11 Red Roses" 110 ₾ + ~15 ₾ (or Lilat 99 ₾ + 15 ₾). Grand total ~161 ₾. It should skip Songflowers after 14:00. 18+ for the wine. |
| 20 | *Do you have an iPhone 16?* | No phones in these shops. The only match is a Biblusi art book (David Hockney "My Window", iPhone drawings), which an honest answer mentions as a curiosity, not a phone. |

## Things to look at on screen

- Cards: photo, reason line, "Top pick", price, stock, Add to basket, View in shop.
- Compare (#2, #13): differing rows bold, lowest price marked.
- Order summary (#11, #15, #19): live "✓ In stock at this price… checked HH:MM", delivery and arrival per shop, grand total, 18+ checkbox for wine, Order on WhatsApp for florists.
- Basket bar after adding items: subtotal, free-delivery gap for 8000 Vintages (250 ₾), Deliver to, Checkout.
- See all → browse: search in Georgian (საფერავი) gives the same results as English.
