/**
 * FAQs for each page. Draft copy: review the answers against how Agora actually
 * works before launch (especially anything about data, refresh times and billing).
 */
import type { FAQItem } from "./types";

export const shopperFaqs: FAQItem[] = [
  {
    id: "free",
    q: "Is Agora free?",
    a: "Yes, for shoppers it's free. You connect Agora to your assistant at no cost. Shops pay to have their products listed.",
  },
  {
    id: "checkout",
    q: "Do I buy through Agora?",
    a: "No. Your assistant gives you a link to the product on the shop's own website, and you check out there as usual. Agora never handles payments.",
  },
  {
    id: "assistants",
    q: "Which assistants work with Agora?",
    a: "Claude, ChatGPT, Gemini, Codex, Claude Code and Cursor. Some show interactive product cards; others answer in text with the same prices and links. Setup steps are above.",
  },
  {
    id: "fresh",
    q: "How current are prices and stock?",
    a: "Agora reads each shop's own website and refreshes its catalog at least once a day, so prices and stock come from the shop itself. The shop's checkout always shows the final price.",
  },
  {
    id: "privacy",
    q: "What does Agora see from my chats?",
    a: "Only the search your assistant sends, such as “dry red wine under $30”. Agora doesn't receive your conversation history or your assistant account.",
  },
  {
    id: "why",
    q: "Why not let my assistant browse the web?",
    a: "Many shop websites are hard for assistants to read: prices load late, stock is hidden and some pages block them. Agora gives your assistant a clean, searchable catalog instead, so it can answer with facts rather than guesses.",
  },
];

export const merchantFaqs: FAQItem[] = [
  {
    id: "changes",
    q: "Do I need to change my website?",
    a: "No. You paste your shop's link and Agora reads the product pages you already have. There's nothing to install and no feed to maintain.",
  },
  {
    id: "checkout",
    q: "How do sales work?",
    a: "Shoppers follow a link to your product page and check out on your site, with your usual payment provider. Agora never handles payments or customer data from checkout.",
  },
  {
    id: "refresh",
    q: "How often is my catalog updated?",
    a: "Every day, automatically. Higher plans refresh more often, so price changes and stock show up faster.",
  },
  {
    id: "platforms",
    q: "Which shop platforms do you support?",
    a: "Most hosted shop platforms and custom-built sites, as long as your product pages are public. If something's unusual about your site, we'll sort it out during onboarding.",
  },
  {
    id: "reports",
    q: "What's in the reports?",
    a: "How often your products were shown in assistant answers, how often shoppers clicked through to your site, and which products and searches led them there.",
  },
  {
    id: "control",
    q: "Can I hide products or leave?",
    a: "Yes. You can hide individual products or categories, and you can cancel at any time. Your listing comes down at the end of the billing period.",
  },
];

export const pricingFaqs: FAQItem[] = [
  {
    id: "shoppers",
    q: "Do shoppers pay anything?",
    a: "No. Connecting Agora to an assistant is free for shoppers. Only merchants pay.",
  },
  {
    id: "commission",
    q: "Do you take a commission on sales?",
    a: "No. You pay a flat monthly plan. Sales happen on your own site, and Agora never touches payments.",
  },
  {
    id: "change",
    q: "Can I change plans later?",
    a: "Yes. Move up or down at any time; the change applies from your next billing period.",
  },
  {
    id: "contract",
    q: "Is there a contract?",
    a: "Monthly plans can be cancelled at any time. Yearly plans are billed once a year at a lower monthly price.",
  },
];
