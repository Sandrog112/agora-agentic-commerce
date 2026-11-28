# Agora website

The marketing site for Agora: a static, front-end-only site with no backend, no API calls and no real data.

- **Stack:** Next.js 16 (App Router, static export), Tailwind CSS 4, Motion, Lucide icons.
- **Pages:** `/` (shoppers), `/merchants`, `/pricing`, `/privacy`, `/terms`, plus a 404 page.
- **Themes:** dark (default) and light. The toggle is in the header and the choice is remembered.

## Run it locally

You need Node.js 20.9 or newer.

```bash
cd app
npm install
npm run dev          # development server with hot reload → http://localhost:3000
```

To build and preview the production version (plain HTML/CSS/JS in `out/`):

```bash
npm run build        # writes the static site to out/
npm start            # serves out/ → http://localhost:3000
```

Other scripts: `npm run lint` and `npm run typecheck`.

## Where the content lives

All sample content is in `src/content/`. To swap in real content, edit these files only; components read everything from them.

| File | What's in it |
|---|---|
| `src/content/site.ts` | **Connector URL** (defined once), site URL, contact email, "Open in Claude/ChatGPT" link templates, navigation, footer links, the optional custom-logo path |
| `src/content/shops.ts` | Shops and products: names, categories, product counts, last-updated times, prices, stock, product-page URLs, and the currency per shop |
| `src/content/scenarios.ts` | Hero chat conversations, the "Without vs With Agora" scenarios and their metrics |
| `src/content/assistants.ts` | Setup steps for each assistant (with links to the official docs), "check it worked" prompts, and the support table |
| `src/content/prompts.ts` | "Try asking" example prompts |
| `src/content/pricing.ts` | Merchant pricing tiers and the plan comparison table |
| `src/content/faqs.ts` | FAQs for home, merchants and pricing |
| `src/content/merchants.ts` | Merchant page samples: onboarding demo, in-assistant example and the visibility-report numbers |
| `src/content/types.ts` | The shape of every content item |

Interface text (headings, buttons, labels, form messages, legal page placeholders) is in **`src/i18n/en.ts`**.

### Common edits

- **Connector URL:** change `CONNECTOR_URL` in `site.ts`. Every setup step, copy button and config snippet updates.
- **Prices and currency:** prices are plain numbers. The symbol comes from each shop's `currency` (`{ code, symbol, position }`), so any currency works.
- **Real product photos:** add `imageSrc` and `imageAlt` to a product. Without them, cards show generated artwork in the brand colours.
- **Real chat screenshots:** put images in `public/screens/`, then add `screenshot: { src: "/screens/book-with.png", alt: "…", width, height }` to the `without` or `with` side of a scenario. That side then shows the image instead of the mock-up.
- **Measured metrics:** edit the values in `scenarios.ts` and set `placeholder: false` to remove the badge.
- **An assistant you can't confirm:** set its `status: "coming-soon"`. The tile stays and the steps are replaced by "Coming soon".
- **Assistant logos:** tiles use two-letter monograms. To use official logos (following each brand's guidelines), put files in `public/assistants/` and set `logoSrc`.

## Brand

- **Colours:** design tokens are at the top of `src/app/globals.css`, with a dark and a light set. Graphite `#0B0B0C`, Carbon `#161618`, Bone `#ECE6DA` and Amber `#F2A93B` are used exactly as written on the brand sheet. The light-mode paper `#F4F2ED`, ink `#1A1917` and deep amber `#BA7D2D` are sampled from the sheet's light panel, which gives no hex values. Other greys are tints and shades derived from these.
- **Fonts (Google Fonts via `next/font`), following ElevenLabs' type system:**
  - Inter, loaded with its optical-size axis. At heading sizes the browser automatically uses the Inter Display cut, set at weight 300 as the closest free match for ElevenLabs' Waldenburg Light. Text is regular Inter at 400, as on the brand sheet.
  - Geist Mono, for code and URLs (ElevenLabs' mono).
  - Space Grotesk appears only in the wordmark, which is already SVG outlines.
- **Type scale:** defined once in `globals.css` (`type-display`, `type-heading`, `type-lead`, `type-title`, `type-body`, `type-caption`, `type-figure`, `eyebrow`). Headings are light and modest in size, text is 13–16px with slightly open tracking, and hierarchy comes from colour rather than bold.
- **Logo:** `src/components/brand/Logo.tsx` is a clean SVG recreation of the mark (on its 14 × 11 grid) and the wordmark (Space Grotesk Medium, converted to outlines). To use your own file, put it in `public/` and set `SITE.customLogoSrc` in `site.ts`. The favicon is `src/app/icon.svg`.

## Translation

All interface text is in `src/i18n/en.ts`. To add a language, copy it (for example `fr.ts`), translate the values and point `src/i18n/index.ts` at it. Text in `src/content/` is sample data; translate it per locale the same way.

## Accessibility and motion

- Keyboard: skip link, visible focus rings, and arrow-key navigation in the tabs and assistant picker. The FAQ is an accordion.
- `prefers-reduced-motion`: animations stop, the hero shows a finished conversation, and step guides don't auto-advance. The hero demo also has a pause button.
- Contrast: text tokens meet WCAG AA in both themes. The light-mode deep amber is only used for fills and icons, not small text. An axe-core audit of all pages in both themes reports no violations.

## Project layout

```
src/
  app/            pages (/, merchants, pricing, privacy, terms), layout, globals.css, icon.svg
  content/        sample data (edit these)
  i18n/           interface text
  components/
    brand/        Logo
    ui/           Button, Badge, CopyButton, Tabs, Section, Reveal, RelativeTime
    product/      ProductCard, ProductArt
    chat/         ChatScreen, AnimatedChat, ChatParts
    assistants/   AgentTile, StepGuide, StepMockup, SupportTable
    pricing/      PricingCard, PricingTiers
    faq/          FAQ
    layout/       Header, Footer, ThemeToggle, Providers
    sections/     page sections (home/, merchants/, CtaBand, LegalPage)
  lib/            formatting, theme script, class helper
```

## Placeholders to replace before launch

- **Connector URL:** `https://example.com/mcp` (`site.ts`)
- **Site URL and contact email:** `example.com` and `hello@example.com` (`site.ts`)
- **Comparison metrics:** every value (`scenarios.ts`)
- **Pricing:** tier names, prices, features and the comparison table (`pricing.ts`)
- **Support table:** works / product cards per assistant (`assistants.ts`). It's based on each assistant's docs; confirm with your own tests.
- **Merchant report numbers** (`merchants.ts`)
- **Shops and products:** all fictional (`shops.ts`)
- **Privacy and Terms text** (`legal.*` in `en.ts`)
- **Merchant form:** validates and shows a success state but sends nothing. Hook up `onSubmit` in `src/components/sections/merchants/MerchantForm.tsx`.
- **Draft copy to review:** FAQ answers and promises such as "daily refresh" and "reply within one working day"
- **"Open in Claude / ChatGPT" links:** these use the `?q=` URL parameter, which isn't a documented API. Re-check before launch.
- **Logo:** recreated as SVG; swap in the master file via `SITE.customLogoSrc` if you prefer.
- **Light-mode colours:** sampled from the brand sheet; replace with exact hex values if you have them.
