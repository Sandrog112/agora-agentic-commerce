/**
 * SAMPLE DATA — shops and products.
 *
 * Every shop and product here is fictional (".example" domains are reserved and
 * never resolve). Replace with real data by editing this file only.
 *
 * - Prices are plain numbers; the currency symbol comes from each shop's `currency`.
 * - Product images: add `imageSrc` (and `imageAlt`) to use a real photo instead of
 *   the generated brand-coloured artwork.
 */
import type { Currency, Product, Shop } from "./types";

/** Default currency for the sample shops. Give any shop its own to mix currencies. */
const SAMPLE_CURRENCY: Currency = { code: "USD", symbol: "$", position: "before" };

/** Sample timestamps are relative to "now" so the demo never looks stale. */
const hoursAgo = (h: number) => new Date(Date.now() - h * 3_600_000).toISOString();

export const shops: Shop[] = [
  {
    id: "ambervale",
    name: "Ambervale Cellars",
    domain: "ambervale.example",
    category: "Wine & spirits",
    description: "Small-producer wines, tasting sets and gifts.",
    productCount: 1284,
    lastUpdated: hoursAgo(2),
    currency: SAMPLE_CURRENCY,
    previewProductIds: ["av-ridge-red", "av-old-vine", "av-amber-white", "av-sparkling"],
    samplePrompt: "Using Agora, find a dry red from Ambervale Cellars under $30 that's in stock.",
  },
  {
    id: "quillmark",
    name: "Quillmark Books",
    domain: "quillmark.example",
    category: "Books",
    description: "New releases, first printings and illustrated editions.",
    productCount: 8920,
    lastUpdated: hoursAgo(4),
    currency: SAMPLE_CURRENCY,
    previewProductIds: ["qm-salt-hardcover", "qm-orbit-street", "qm-slow-cooking", "qm-small-weathers"],
    samplePrompt: "Using Agora, what hardcovers under $30 does Quillmark Books have in stock?",
  },
  {
    id: "fernhollow",
    name: "Fernhollow Outfitters",
    domain: "fernhollow.example",
    category: "Outdoor & running",
    description: "Trail running, hiking and camping gear.",
    productCount: 2317,
    lastUpdated: hoursAgo(1),
    currency: SAMPLE_CURRENCY,
    previewProductIds: ["fh-ridge-shell", "fh-trail-runner", "fh-daypack", "fh-tent"],
    samplePrompt: "Using Agora, find a waterproof jacket in size M at Fernhollow Outfitters.",
  },
  {
    id: "kilnhouse",
    name: "Kilnhouse Goods",
    domain: "kilnhouse.example",
    category: "Home & kitchen",
    description: "Hand-thrown ceramics, lighting and coffee gear.",
    productCount: 642,
    lastUpdated: hoursAgo(6),
    currency: SAMPLE_CURRENCY,
    previewProductIds: ["kh-pour-over", "kh-dune-lamp", "kh-mugs", "kh-bud-vase"],
    samplePrompt: "Using Agora, show me ceramic table lamps under $120 from Kilnhouse Goods.",
  },
  {
    id: "tessel",
    name: "Tessel Audio",
    domain: "tessel.example",
    category: "Audio & electronics",
    description: "Headphones and speakers, tuned in-house.",
    productCount: 389,
    lastUpdated: hoursAgo(3),
    currency: SAMPLE_CURRENCY,
    previewProductIds: ["ta-one", "ta-pocket", "ta-studio", "ta-lite"],
    samplePrompt: "Using Agora, compare noise-cancelling headphones at Tessel Audio under $200.",
  },
  {
    id: "marblefox",
    name: "Marble Fox Toys",
    domain: "marblefox.example",
    category: "Toys & games",
    description: "Wooden toys, puzzles and science kits.",
    productCount: 1105,
    lastUpdated: hoursAgo(5),
    currency: SAMPLE_CURRENCY,
    previewProductIds: ["mf-rocket-kit", "mf-arch-blocks", "mf-night-sky", "mf-planetarium"],
    samplePrompt: "Using Agora, find a science kit for a 9-year-old at Marble Fox Toys.",
  },
];

export const products: Product[] = [
  /* Ambervale Cellars */
  {
    id: "av-ridge-red",
    shopId: "ambervale",
    name: "Kestrel Ridge Reserve Red 2021",
    detail: "Dry red · 750 ml · 13.5%",
    price: 24,
    stock: { status: "in_stock", quantity: 18 },
    url: "https://ambervale.example/wines/kestrel-ridge-reserve-2021",
    art: { shape: "bottle", variant: 1 },
    badge: "Top pick",
  },
  {
    id: "av-old-vine",
    shopId: "ambervale",
    name: "Old Vine Garnacha 2020",
    detail: "Dry red · 750 ml · 14%",
    price: 28.5,
    stock: { status: "low_stock", quantity: 3 },
    url: "https://ambervale.example/wines/old-vine-garnacha-2020",
    art: { shape: "bottle", variant: 2 },
  },
  {
    id: "av-amber-white",
    shopId: "ambervale",
    name: "Skin-Contact Amber White 2022",
    detail: "Dry white · 750 ml · 12.5%",
    price: 22,
    stock: { status: "in_stock", quantity: 11 },
    url: "https://ambervale.example/wines/skin-contact-amber-2022",
    art: { shape: "bottle", variant: 3 },
  },
  {
    id: "av-sparkling",
    shopId: "ambervale",
    name: "Coastline Brut Sparkling",
    detail: "Sparkling · 750 ml · NV",
    price: 31,
    stock: { status: "in_stock", quantity: 9 },
    url: "https://ambervale.example/wines/coastline-brut",
    art: { shape: "glass", variant: 1 },
  },

  /* Quillmark Books */
  {
    id: "qm-salt-hardcover",
    shopId: "quillmark",
    name: "The Salt Cartographer",
    detail: "Ines Varga · Hardcover · 1st printing",
    price: 26,
    stock: { status: "low_stock", quantity: 4 },
    url: "https://quillmark.example/books/salt-cartographer-hardcover",
    art: { shape: "book", variant: 1 },
    badge: "Exact match",
  },
  {
    id: "qm-salt-paperback",
    shopId: "quillmark",
    name: "The Salt Cartographer",
    detail: "Ines Varga · Paperback",
    price: 14.99,
    stock: { status: "in_stock", quantity: 22 },
    url: "https://quillmark.example/books/salt-cartographer-paperback",
    art: { shape: "book", variant: 2 },
  },
  {
    id: "qm-orbit-street",
    shopId: "quillmark",
    name: "Orbit Street: A First Atlas of the Stars",
    detail: "Illustrated · Ages 8–12 · Hardcover",
    price: 19.5,
    stock: { status: "in_stock", quantity: 14 },
    url: "https://quillmark.example/books/orbit-street",
    art: { shape: "books", variant: 1 },
  },
  {
    id: "qm-slow-cooking",
    shopId: "quillmark",
    name: "Field Notes on Slow Cooking",
    detail: "Hardcover · 312 pages",
    price: 34,
    stock: { status: "low_stock", quantity: 2 },
    url: "https://quillmark.example/books/field-notes-slow-cooking",
    art: { shape: "book", variant: 3 },
  },
  {
    id: "qm-small-weathers",
    shopId: "quillmark",
    name: "Small Weathers",
    detail: "Poems · Paperback",
    price: 16,
    stock: { status: "in_stock", quantity: 7 },
    url: "https://quillmark.example/books/small-weathers",
    art: { shape: "book", variant: 2 },
  },

  /* Fernhollow Outfitters */
  {
    id: "fh-ridge-shell",
    shopId: "fernhollow",
    name: "Ridge Shell Waterproof Jacket",
    detail: "Men's · Size M · 280 g",
    price: 139,
    compareAt: 165,
    stock: { status: "in_stock", quantity: 6 },
    url: "https://fernhollow.example/jackets/ridge-shell",
    art: { shape: "jacket", variant: 1 },
    badge: "Top pick",
  },
  {
    id: "fh-tempo-shell",
    shopId: "fernhollow",
    name: "Tempo Running Shell",
    detail: "Unisex · Size M · 160 g",
    price: 98,
    stock: { status: "in_stock", quantity: 11 },
    url: "https://fernhollow.example/jackets/tempo-running-shell",
    art: { shape: "jacket", variant: 3 },
  },
  {
    id: "fh-storm-shell",
    shopId: "fernhollow",
    name: "Stormline Packable Shell",
    detail: "Women's · Size M · 210 g",
    price: 129,
    stock: { status: "low_stock", quantity: 2 },
    url: "https://fernhollow.example/jackets/stormline-packable",
    art: { shape: "jacket", variant: 2 },
  },
  {
    id: "fh-trail-runner",
    shopId: "fernhollow",
    name: "Switchback Trail Runner",
    detail: "Unisex · Sizes 38–47",
    price: 118,
    stock: { status: "in_stock", quantity: 23 },
    url: "https://fernhollow.example/shoes/switchback",
    art: { shape: "shoe", variant: 1 },
  },
  {
    id: "fh-daypack",
    shopId: "fernhollow",
    name: "Cairn 22L Daypack",
    detail: "Water-resistant · 22 L",
    price: 74,
    stock: { status: "in_stock", quantity: 15 },
    url: "https://fernhollow.example/packs/cairn-22",
    art: { shape: "backpack", variant: 1 },
  },
  {
    id: "fh-flask",
    shopId: "fernhollow",
    name: "Summit Insulated Flask",
    detail: "750 ml · Hot for 12 h",
    price: 32,
    stock: { status: "in_stock", quantity: 40 },
    url: "https://fernhollow.example/kitchen/summit-flask",
    art: { shape: "flask", variant: 1 },
  },
  {
    id: "fh-tent",
    shopId: "fernhollow",
    name: "Lumen Two-Person Tent",
    detail: "2.1 kg · 3-season",
    price: 289,
    stock: { status: "in_stock", quantity: 5 },
    url: "https://fernhollow.example/tents/lumen-2p",
    art: { shape: "tent", variant: 1 },
  },

  /* Kilnhouse Goods */
  {
    id: "kh-pour-over",
    shopId: "kilnhouse",
    name: "Pour-Over Coffee Set",
    detail: "Stoneware dripper + carafe",
    price: 48,
    stock: { status: "in_stock", quantity: 12 },
    url: "https://kilnhouse.example/coffee/pour-over-set",
    art: { shape: "kettle", variant: 1 },
    badge: "Top pick",
  },
  {
    id: "kh-mugs",
    shopId: "kilnhouse",
    name: "Speckled Stoneware Mugs, pair",
    detail: "2 × 350 ml · Dishwasher safe",
    price: 32,
    stock: { status: "in_stock", quantity: 30 },
    url: "https://kilnhouse.example/coffee/speckled-mugs",
    art: { shape: "mug", variant: 1 },
  },
  {
    id: "kh-dune-lamp",
    shopId: "kilnhouse",
    name: "Dune Ceramic Table Lamp",
    detail: "Linen shade · 42 cm",
    price: 112,
    stock: { status: "in_stock", quantity: 8 },
    url: "https://kilnhouse.example/lighting/dune-lamp",
    art: { shape: "lamp", variant: 1 },
  },
  {
    id: "kh-bud-vase",
    shopId: "kilnhouse",
    name: "Ridge Bud Vase",
    detail: "Hand-thrown · 18 cm",
    price: 26,
    stock: { status: "low_stock", quantity: 3 },
    url: "https://kilnhouse.example/decor/ridge-bud-vase",
    art: { shape: "vase", variant: 1 },
  },

  /* Tessel Audio */
  {
    id: "ta-one",
    shopId: "tessel",
    name: "Tessel One Wireless Headphones",
    detail: "Noise cancelling · 40 h battery",
    price: 199,
    compareAt: 229,
    stock: { status: "in_stock", quantity: 16 },
    url: "https://tessel.example/headphones/one",
    art: { shape: "headphones", variant: 1 },
  },
  {
    id: "ta-pocket",
    shopId: "tessel",
    name: "Pocket Speaker Mini",
    detail: "Waterproof · 12 h battery",
    price: 59,
    stock: { status: "in_stock", quantity: 44 },
    url: "https://tessel.example/speakers/pocket-mini",
    art: { shape: "speaker", variant: 1 },
  },
  {
    id: "ta-studio",
    shopId: "tessel",
    name: "Studio Bookshelf Speakers",
    detail: "Pair · Bluetooth + optical",
    price: 249,
    stock: { status: "low_stock", quantity: 2 },
    url: "https://tessel.example/speakers/studio-bookshelf",
    art: { shape: "speaker", variant: 2 },
  },
  {
    id: "ta-lite",
    shopId: "tessel",
    name: "Tessel Lite Headphones",
    detail: "Wireless · 30 h battery",
    price: 89,
    stock: { status: "out_of_stock" },
    url: "https://tessel.example/headphones/lite",
    art: { shape: "headphones", variant: 2 },
  },

  /* Marble Fox Toys */
  {
    id: "mf-rocket-kit",
    shopId: "marblefox",
    name: "Build-a-Rocket Science Kit",
    detail: "Ages 8+ · 64 pieces",
    price: 34,
    stock: { status: "in_stock", quantity: 19 },
    url: "https://marblefox.example/kits/build-a-rocket",
    art: { shape: "rocket", variant: 1 },
    badge: "Top pick",
  },
  {
    id: "mf-arch-blocks",
    shopId: "marblefox",
    name: "Stacking Arch Blocks",
    detail: "Solid wood · 14 pieces",
    price: 42,
    stock: { status: "in_stock", quantity: 9 },
    url: "https://marblefox.example/wooden/stacking-arch",
    art: { shape: "blocks", variant: 1 },
  },
  {
    id: "mf-night-sky",
    shopId: "marblefox",
    name: "Night Sky 500-Piece Puzzle",
    detail: "Ages 10+ · Glow in the dark",
    price: 22,
    stock: { status: "in_stock", quantity: 27 },
    url: "https://marblefox.example/puzzles/night-sky-500",
    art: { shape: "puzzle", variant: 1 },
  },
  {
    id: "mf-planetarium",
    shopId: "marblefox",
    name: "Pocket Planetarium",
    detail: "Ages 6+ · 3 star discs",
    price: 38,
    stock: { status: "low_stock", quantity: 4 },
    url: "https://marblefox.example/kits/pocket-planetarium",
    art: { shape: "gift", variant: 1 },
  },
];

/* ---------------------------------------------------------------- helpers */

const shopById = new Map(shops.map((s) => [s.id, s]));
const productById = new Map(products.map((p) => [p.id, p]));

export function getShop(id: string): Shop {
  const shop = shopById.get(id);
  if (!shop) throw new Error(`Unknown shop id "${id}" in content/shops.ts`);
  return shop;
}

export function getProduct(id: string): Product {
  const product = productById.get(id);
  if (!product) throw new Error(`Unknown product id "${id}" in content/shops.ts`);
  return product;
}

export function getProducts(ids: string[]): Product[] {
  return ids.map(getProduct);
}
