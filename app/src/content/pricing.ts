/**
 * PLACEHOLDER — merchant pricing. Names, prices and features are all placeholders
 * (`placeholder: true` shows a badge on the page). Shoppers are always free.
 */
import { MERCHANT_CTA_HREF } from "./site";
import type { Currency, PricingComparisonRow, PricingTier } from "./types";

const PRICING_CURRENCY: Currency = { code: "USD", symbol: "$", position: "before" };

/** Yearly prices are per month, billed yearly. */
export const pricingTiers: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    placeholder: true,
    blurb: "For a small shop that wants to be found in AI assistants.",
    price: { monthly: 49, yearly: 39 },
    currency: PRICING_CURRENCY,
    features: [
      "Up to 500 products",
      "Catalog refreshed daily",
      "Searchable in every connected assistant",
      "Monthly visibility report",
      "Email support",
    ],
    cta: { label: "Book a call", href: MERCHANT_CTA_HREF },
  },
  {
    id: "growth",
    name: "Growth",
    placeholder: true,
    blurb: "For growing shops that want to see what's working.",
    price: { monthly: 149, yearly: 119 },
    currency: PRICING_CURRENCY,
    features: [
      "Up to 10,000 products",
      "Catalog refreshed every 6 hours",
      "Product cards with your images",
      "Weekly reports: shown, clicked, top searches",
      "Priority onboarding",
    ],
    cta: { label: "Book a call", href: MERCHANT_CTA_HREF },
    highlighted: true,
  },
  {
    id: "scale",
    name: "Scale",
    placeholder: true,
    blurb: "For large catalogs and multi-brand retailers.",
    price: { monthly: null, yearly: null },
    currency: PRICING_CURRENCY,
    features: [
      "Unlimited products",
      "Hourly refresh",
      "Multiple storefronts",
      "Report exports",
      "Dedicated support",
    ],
    cta: { label: "Talk to us", href: MERCHANT_CTA_HREF },
  },
];

/** Comparison table under the tiers. Column order follows `pricingTiers`. */
export const pricingComparison: PricingComparisonRow[] = [
  { label: "Products", values: ["500", "10,000", "Unlimited"] },
  { label: "Catalog refresh", values: ["Daily", "Every 6 hours", "Hourly"] },
  { label: "Search in every connected assistant", values: [true, true, true] },
  { label: "Product cards with images", values: [false, true, true] },
  { label: "Visibility reports", values: ["Monthly", "Weekly", "Weekly + exports"] },
  { label: "Multiple storefronts", values: [false, false, true] },
  { label: "Support", values: ["Email", "Priority", "Dedicated"] },
];
