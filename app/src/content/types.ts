/**
 * Shared types for every content file in this folder.
 * Components read content only through these shapes, so swapping sample data for
 * real data means editing the content files, not the components.
 */

/* ----------------------------------------------------------------- shops */

export type Currency = {
  /** ISO 4217 code, e.g. "USD". Used for screen readers and data attributes. */
  code: string;
  /** Symbol shown next to prices, e.g. "$", "€", "₾". */
  symbol: string;
  /** Where the symbol goes. Defaults to "before". */
  position?: "before" | "after";
};

/** Generated placeholder artwork (no photos). Replace with `imageSrc` on a product for real images. */
export type ArtShape =
  | "bottle"
  | "glass"
  | "book"
  | "books"
  | "jacket"
  | "shoe"
  | "backpack"
  | "flask"
  | "mug"
  | "vase"
  | "lamp"
  | "kettle"
  | "headphones"
  | "speaker"
  | "blocks"
  | "rocket"
  | "puzzle"
  | "gift"
  | "tent";

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export type Product = {
  id: string;
  shopId: string;
  name: string;
  /** One short line under the name: size, vintage, format… */
  detail: string;
  price: number;
  /** Optional previous price, shown struck through. */
  compareAt?: number;
  stock: { status: StockStatus; quantity?: number };
  /** Product page on the shop's own site. */
  url: string;
  art: { shape: ArtShape; variant?: 1 | 2 | 3 };
  /** Real product image. When set it replaces the generated artwork. */
  imageSrc?: string;
  imageAlt?: string;
  /** Small label on the card, e.g. "Top pick". */
  badge?: string;
};

export type Shop = {
  id: string;
  name: string;
  domain: string;
  category: string;
  description: string;
  productCount: number;
  /** ISO timestamp of the last catalog refresh. */
  lastUpdated: string;
  currency: Currency;
  /** Products shown when a visitor selects this shop. */
  previewProductIds: string[];
  /** A prompt visitors can copy to ask about this shop. */
  samplePrompt: string;
};

/* ------------------------------------------------------------ chat & demos */

export type ChatMessage =
  | { kind: "user"; text: string }
  | { kind: "assistant"; text: string; hedge?: boolean }
  | { kind: "tool"; label: string; detail?: string; state?: "done" | "failed" | "running" }
  | { kind: "products"; productIds: string[] };

/** A real screenshot that replaces a mocked chat screen. Put files in /public/screens/. */
export type Screenshot = { src: string; alt: string; width: number; height: number };

export type ChatSide = {
  messages: ChatMessage[];
  /** When set, the chat screen shows this image instead of the mock. */
  screenshot?: Screenshot;
};

export type Metric = {
  id: string;
  label: string;
  without: string;
  with: string;
  /** Shows a "Placeholder" badge until you put in measured numbers. */
  placeholder: boolean;
};

export type Scenario = {
  id: string;
  tabLabel: string;
  /** What the person asked (shown on both sides). */
  prompt: string;
  without: ChatSide;
  with: ChatSide;
  metrics: Metric[];
};

export type HeroConversation = {
  id: string;
  prompt: string;
  searchingLabel: string;
  resultLabel: string;
  productIds: string[];
  reply: string;
};

/* ------------------------------------------------------------ assistants */

export type SupportLevel = "yes" | "no" | "unconfirmed";

/**
 * Animated UI mock-ups used by the setup step guide (no video).
 * They are deliberately abstract: only labels confirmed in the official docs are
 * written out; everything else is drawn as neutral skeleton bars.
 */
export type StepMock =
  /** A menu path, e.g. ["Customize", "Connectors"]. */
  | { type: "menu"; title: string; trail: string[] }
  | {
      type: "form";
      title: string;
      fields: { label: string; value: string; mono?: boolean }[];
      submit?: string;
    }
  | { type: "status"; title: string; item: string; label: string }
  | {
      type: "choice";
      title: string;
      options: string[];
      selected: number;
      checkbox?: string;
      submit?: string;
    }
  | { type: "toggle"; title: string; items: string[]; on: string }
  | { type: "terminal"; title?: string; lines: { kind: "cmd" | "out"; text: string }[] }
  | { type: "code"; filename: string; code: string }
  | { type: "composer"; typed: string; picker?: string[]; pick?: string };

export type SetupStep = {
  title: string;
  body: string;
  /** Optional copy button (connector URL, command, config snippet). */
  copy?: { label: string; value: string };
  mock: StepMock;
};

export type Assistant = {
  id: string;
  name: string;
  /** Where it runs, e.g. "Web, desktop & mobile". */
  surface: string;
  status: "available" | "coming-soon";
  /** Plan or account requirements in one short line. */
  requirements: string;
  /** Official documentation the steps were taken from. */
  docsUrl: string;
  support: { works: SupportLevel; productCards: SupportLevel };
  /** Two-letter monogram shown on the tile until an official logo is added. */
  monogram: string;
  /** Optional logo file in /public/assistants/ (respect each brand's guidelines). */
  logoSrc?: string;
  steps: SetupStep[];
  verify: { prompt: string; expect: string };
};

/* ------------------------------------------------------- prompts, pricing, faq */

export type ExamplePrompt = { id: string; category: string; text: string };

export type PricingTier = {
  id: string;
  name: string;
  /** Marks name/price/features as placeholders on the page. */
  placeholder: boolean;
  blurb: string;
  /** null = custom pricing ("Let's talk"). */
  price: { monthly: number | null; yearly: number | null };
  currency: Currency;
  features: string[];
  cta: { label: string; href: string };
  highlighted?: boolean;
};

export type PricingComparisonRow = { label: string; values: (string | boolean)[] };

export type FAQItem = { id: string; q: string; a: string };
