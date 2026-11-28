/**
 * Site-wide settings. Edit here; everything else reads from this file.
 */

/**
 * PLACEHOLDER — the URL shoppers paste into their assistant.
 * Defined once: setup steps, copy buttons and config snippets all use it.
 */
export const CONNECTOR_URL = "https://example.com/mcp";

/** Name used in assistant setup ("Name it Agora"). */
export const CONNECTOR_NAME = "Agora";

export const SITE = {
  name: "Agora",
  /** PLACEHOLDER — used for metadata only. */
  url: "https://example.com",
  /** PLACEHOLDER — shown on the legal pages. */
  contactEmail: "hello@example.com",
  /** PLACEHOLDER — legal entity name for the footer and legal pages. */
  legalName: "Agora",
  /**
   * Optional: path to your own logo file in /public (e.g. "/brand/agora-logo.svg").
   * When set, it replaces the built-in SVG logo everywhere. Leave null to use the built-in one.
   */
  customLogoSrc: null as string | null,
};

/**
 * "Open in …" links that prefill a prompt. `{prompt}` is replaced with the URL-encoded prompt.
 * These are de-facto URL parameters, not documented APIs: re-check them before launch.
 */
export const OPEN_IN_LINKS = [
  { id: "claude", label: "Claude", template: "https://claude.ai/new?q={prompt}" },
  { id: "chatgpt", label: "ChatGPT", template: "https://chatgpt.com/?q={prompt}" },
] as const;

/** Main navigation. `href` values starting with "/#" scroll to a section on the home page. */
export const NAV_LINKS = [
  { id: "how", href: "/#how-it-works" },
  { id: "connect", href: "/#connect" },
  { id: "shops", href: "/#shops" },
  { id: "merchants", href: "/merchants/" },
  { id: "pricing", href: "/pricing/" },
] as const;

export const FOOTER_LINKS = {
  shoppers: [
    { id: "how", href: "/#how-it-works" },
    { id: "compare", href: "/#compare" },
    { id: "connect", href: "/#connect" },
    { id: "shops", href: "/#shops" },
    { id: "try", href: "/#try" },
  ],
  merchants: [
    { id: "merchants", href: "/merchants/" },
    { id: "onboarding", href: "/merchants/#onboarding" },
    { id: "reports", href: "/merchants/#reports" },
    { id: "pricing", href: "/pricing/" },
    { id: "book", href: "/merchants/#book" },
  ],
  legal: [
    { id: "privacy", href: "/privacy/" },
    { id: "terms", href: "/terms/" },
  ],
} as const;

/** Where the merchant call-to-action buttons point. */
export const MERCHANT_CTA_HREF = "/merchants/#book";
