/**
 * SAMPLE DATA — the merchant page: onboarding demo, "inside the assistant" chat and
 * the visibility report mock-up. All numbers are invented.
 */
import type { ChatMessage } from "./types";

/** Shop used for the onboarding animation and the in-assistant example. */
export const merchantDemo = {
  shopId: "fernhollow",
  url: "fernhollow.example",
  importedProducts: 2317,
  nextRefreshHours: 6,
};

/** The conversation shown in "Your shop, the way buyers see it". */
export const merchantChat: { prompt: string; messages: ChatMessage[] } = {
  prompt: "I need a light daypack and a flask for weekend hikes, under $120 for both.",
  messages: [
    { kind: "tool", label: "Searched Agora", detail: "6 shops · 12 matches" },
    { kind: "products", productIds: ["fh-daypack", "fh-flask"] },
    {
      kind: "assistant",
      text: "Fernhollow Outfitters has both in stock: the Cairn 22L Daypack ($74.00) and the Summit Insulated Flask ($32.00), $106.00 together. Each one links to its page on Fernhollow's site.",
    },
  ],
};

/** Visibility report mock-up. PLACEHOLDER numbers. */
export const sampleReport = {
  stats: [
    { id: "shown", label: "Shown in answers", value: 12480, change: 18 },
    { id: "views", label: "Product card views", value: 6912, change: 12 },
    { id: "clicks", label: "Clicks to your site", value: 1936, change: 24 },
    { id: "ctr", label: "Click-through rate", value: 15.5, unit: "%", change: 2.1 },
  ],
  /** Times shown per week, oldest first. */
  weekly: [820, 1040, 980, 1310, 1420, 1690, 1880, 2140],
  topProducts: [
    { productId: "fh-ridge-shell", shown: 2410, clicks: 412 },
    { productId: "fh-trail-runner", shown: 1980, clicks: 301 },
    { productId: "fh-daypack", shown: 1460, clicks: 233 },
  ],
  byAssistant: [
    { name: "Claude", share: 41 },
    { name: "ChatGPT", share: 33 },
    { name: "Gemini", share: 14 },
    { name: "Others", share: 12 },
  ],
};
