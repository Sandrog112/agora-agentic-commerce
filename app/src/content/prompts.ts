/**
 * SAMPLE DATA — "Try asking" prompts.
 * Each prompt gets a copy button and "Open in …" links (templates live in ./site.ts).
 * Starting with "Using Agora" nudges the assistant to use the connector.
 */
import type { ExamplePrompt } from "./types";

export const examplePrompts: ExamplePrompt[] = [
  {
    id: "running-jacket",
    category: "Outdoor",
    text: "Using Agora, find a waterproof running jacket in size M under $150 that's in stock. Compare the top three.",
  },
  {
    id: "dinner-wine",
    category: "Wine",
    text: "Using Agora, pick a dry red under $30 to go with roast lamb. Only show bottles that are in stock.",
  },
  {
    id: "exact-book",
    category: "Books",
    text: "Using Agora, find the hardcover of The Salt Cartographer by Ines Varga and tell me which shop has it cheapest.",
  },
  {
    id: "coffee-gift",
    category: "Gifts",
    text: "Using Agora, suggest a gift for a coffee lover under $60, with the exact price and a link to buy it.",
  },
  {
    id: "two-shop-gift",
    category: "Gifts",
    text: "Using Agora, put together a space-themed book and toy for a 10-year-old, about $60 in total, from any shops.",
  },
  {
    id: "lamp",
    category: "Home",
    text: "Using Agora, show me ceramic table lamps under $120 and tell me which ones are in stock.",
  },
];
