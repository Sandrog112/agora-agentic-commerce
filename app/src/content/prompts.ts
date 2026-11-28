/**
 * "Try asking" prompts.
 * Each prompt gets a copy button and "Open in …" links (templates live in ./site.ts).
 * Written the way people ask: once Agora is connected, the assistant picks it for shopping
 * requests on its own. The section's tip covers assistants that browse the web instead.
 * Every prompt here has real matches in the current catalogs.
 */
import type { ExamplePrompt } from "./types";

export const examplePrompts: ExamplePrompt[] = [
  {
    id: "rare-white",
    category: "Wine",
    text: "Pick a white wine from a rare Georgian grape for dinner tonight, under 40 ₾, delivered in Tbilisi.",
  },
  {
    id: "chacha",
    category: "Wine",
    text: "Find a bottle of chacha as a gift that can be delivered in Tbilisi today.",
  },
  {
    id: "peonies",
    category: "Flowers",
    text: "Find a bouquet with peonies or hydrangeas for a birthday on Saturday, under 250 ₾, delivered in Tbilisi.",
  },
  {
    id: "tulips",
    category: "Flowers",
    text: "Find a tulip bouquet under 120 ₾ that can arrive in Tbilisi today, and tell me the delivery cost.",
  },
  {
    id: "picture-book",
    category: "Books",
    text: "Find a picture book in Georgian for a 5-year-old, under 20 ₾, and explain in English what it's about.",
  },
  {
    id: "strawberries",
    category: "Gifts",
    text: "Find chocolate-covered strawberries that can be delivered in Tbilisi tonight.",
  },
];
