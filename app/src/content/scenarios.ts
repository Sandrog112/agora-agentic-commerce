/**
 * SAMPLE DATA — the animated hero chat and the "Without Agora vs With Agora" tabs.
 *
 * Product cards reference product ids from ./shops.ts.
 *
 * Swapping in real screenshots: add `screenshot: { src, alt, width, height }` to a
 * scenario's `without` or `with` side (files go in /public/screens/). The mocked
 * chat for that side is then replaced by the image.
 *
 * Metrics: every value is a PLACEHOLDER until you run the before/after test
 * (time, products found, wrong facts, reached a buy link). Set `placeholder: false`
 * once a value is measured.
 */
import type { HeroConversation, Scenario } from "./types";

export const heroConversations: HeroConversation[] = [
  {
    id: "jacket",
    prompt: "Find me a waterproof running jacket in size M, under $150, in stock.",
    searchingLabel: "Searching 6 shops on Agora",
    resultLabel: "18 matches · 3 fit your size and budget",
    productIds: ["fh-ridge-shell", "fh-tempo-shell", "fh-storm-shell"],
    reply:
      "All three are in stock in size M. The Ridge Shell is the most waterproof and $26 off today; the Tempo is the lightest if you mostly run in drizzle.",
  },
  {
    id: "coffee-gift",
    prompt: "A gift for a coffee lover, under $60. Something they'll use every day.",
    searchingLabel: "Searching 6 shops on Agora",
    resultLabel: "11 matches across 2 shops",
    productIds: ["kh-pour-over", "kh-mugs", "fh-flask"],
    reply:
      "The Pour-Over Coffee Set is the strongest pick at $48.00. If you can stretch a little, add the speckled mugs to make it a set.",
  },
];

export const scenarios: Scenario[] = [
  {
    id: "book",
    tabLabel: "A specific book",
    prompt: "Find the hardcover of The Salt Cartographer by Ines Varga, under $30, that I can buy today.",
    without: {
      messages: [
        { kind: "tool", label: "Searched the web", detail: "6 results · 4 pages opened" },
        { kind: "tool", label: "Opened a bookshop page", detail: "Price didn't load", state: "failed" },
        {
          kind: "assistant",
          hedge: true,
          text: "I found a few listings for The Salt Cartographer, but I couldn't confirm a current price. It seems to sell for roughly $18–$35 depending on the edition. One listing mentions a hardcover, but it may be the paperback. I'd suggest checking a bookseller's site to confirm price and stock.",
        },
      ],
    },
    with: {
      messages: [
        { kind: "tool", label: "Searched Agora", detail: "6 shops · 2 matches" },
        { kind: "products", productIds: ["qm-salt-hardcover", "qm-salt-paperback"] },
        {
          kind: "assistant",
          text: "Quillmark Books has the hardcover first printing for $26.00, with 4 left. The paperback is $14.99 if you'd rather save. Both open on Quillmark's own site to buy.",
        },
      ],
    },
    metrics: [
      { id: "time", label: "Time to answer", without: "2 min 40 s", with: "12 s", placeholder: true },
      { id: "found", label: "Matching products found", without: "0 confirmed", with: "2", placeholder: true },
      { id: "wrong", label: "Wrong facts", without: "2", with: "0", placeholder: true },
      { id: "buy", label: "Reached a buy link", without: "No", with: "Yes", placeholder: true },
    ],
  },
  {
    id: "wine",
    tabLabel: "A bottle of wine",
    prompt: "A dry red under $30 to go with roast lamb on Saturday. It has to be in stock.",
    without: {
      messages: [
        { kind: "tool", label: "Searched the web", detail: "8 results · 5 pages opened" },
        { kind: "tool", label: "Opened 3 shop pages", detail: "Stock not shown", state: "failed" },
        {
          kind: "assistant",
          hedge: true,
          text: "A Garnacha or a Syrah would pair well with lamb. Bottles like these usually cost somewhere between $15 and $40, but I can't see live stock or confirm current prices. You could check a wine shop's website or call ahead.",
        },
      ],
    },
    with: {
      messages: [
        { kind: "tool", label: "Searched Agora", detail: "6 shops · 9 matches" },
        { kind: "products", productIds: ["av-ridge-red", "av-old-vine"] },
        {
          kind: "assistant",
          text: "Two dry reds under $30, both in stock at Ambervale Cellars. The Kestrel Ridge Reserve ($24.00) is the safer pairing with lamb; the Old Vine Garnacha ($28.50) is richer, but only 3 are left.",
        },
      ],
    },
    metrics: [
      { id: "time", label: "Time to answer", without: "3 min 05 s", with: "15 s", placeholder: true },
      { id: "found", label: "Matching products found", without: "0 confirmed", with: "9", placeholder: true },
      { id: "wrong", label: "Wrong facts", without: "3", with: "0", placeholder: true },
      { id: "buy", label: "Reached a buy link", without: "No", with: "Yes", placeholder: true },
    ],
  },
  {
    id: "gift",
    tabLabel: "A gift from two shops",
    prompt: "A space-themed gift for a 10-year-old: one book and one toy, about $60 in total.",
    without: {
      messages: [
        { kind: "tool", label: "Searched the web", detail: "10 results · 6 pages opened" },
        {
          kind: "assistant",
          hedge: true,
          text: "Some ideas: a children's astronomy atlas (usually around $15–25) and a model rocket kit (often $30–50). I wasn't able to check which shops have them in stock or the exact prices, so the total could be higher than $60.",
        },
      ],
    },
    with: {
      messages: [
        { kind: "tool", label: "Searched Agora", detail: "2 shops · 7 matches" },
        { kind: "products", productIds: ["qm-orbit-street", "mf-rocket-kit"] },
        {
          kind: "assistant",
          text: "Orbit Street ($19.50, Quillmark Books) and the Build-a-Rocket Science Kit ($34.00, Marble Fox Toys) come to $53.50. Both are in stock, and each one opens on its own shop's site to buy.",
        },
      ],
    },
    metrics: [
      { id: "time", label: "Time to answer", without: "4 min 10 s", with: "18 s", placeholder: true },
      { id: "found", label: "Matching products found", without: "0 confirmed", with: "7", placeholder: true },
      { id: "wrong", label: "Wrong facts", without: "2", with: "0", placeholder: true },
      { id: "buy", label: "Reached a buy link", without: "No", with: "Yes, both shops", placeholder: true },
    ],
  },
];
