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
    id: "fresh",
    q: "How current are prices and stock?",
    a: "Agora reads prices and stock from each shop's own website, and checks them again live on the shop's site when you go to order. The shop's checkout always shows the final price.",
  },
  {
    id: "privacy",
    q: "What does Agora see from my chats?",
    a: "Only what your assistant sends to search or order, such as “dry red wine under 50”, plus the delivery details you choose to give for an order. Agora doesn't receive your conversation history or your assistant account.",
  },
];

export const merchantFaqs: FAQItem[] = [
  {
    id: "refresh",
    q: "How often is my catalog updated?",
    a: "We re-import your catalog regularly, and every order is first checked live against your site, so a buyer never orders at an old price. Automatic daily refresh is coming.",
  },
  {
    id: "platforms",
    q: "Which shop platforms do you support?",
    a: "Shops on Agora already run on Shopify, WordPress, Wix, CS-Cart and custom-built sites. If your product pages are public, we can read them; anything unusual we sort out during onboarding.",
  },
  {
    id: "reports",
    q: "What's in the reports?",
    a: "Reports are coming soon: how often your products were shown in assistant answers, how often shoppers clicked through to your site, and which products and searches led them there.",
  },
  {
    id: "control",
    q: "Can I hide products or leave?",
    a: "Yes. Tell us which products or categories to leave out, or ask us to take your shop off Agora, and we'll do it.",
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
