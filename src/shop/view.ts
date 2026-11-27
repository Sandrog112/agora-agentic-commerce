// The interactive product view (an MCP App). Assistants that support MCP Apps render it
// inside the conversation: search results as photo cards, one product as a detail card,
// a checkout as a per-shop summary. Every card links to the shop's own product page.
//
// Spec: MCP Apps (io.modelcontextprotocol/ui). The browser client comes from the official
// @modelcontextprotocol/ext-apps package; its CDN and the shops' image hosts are declared
// in the resource's CSP, so the sandbox lets them load.

import { createHash } from "node:crypto";
import type { ResourceDef } from "../mcp/rpc.ts";
import { loadCatalog } from "../catalog/store.ts";

const APP_CLIENT = "https://unpkg.com/@modelcontextprotocol/ext-apps@1.7.5/dist/src/app-with-deps.js";

const HTML = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="color-scheme" content="light dark"><title>Georgian Shops</title>
<style>
  :root {
    /* The host's theme variables when it sends them; sensible fallbacks otherwise. */
    --fg: var(--color-text-primary, CanvasText);
    --muted: var(--color-text-secondary, color-mix(in srgb, CanvasText 62%, transparent));
    --line: var(--color-border-tertiary, color-mix(in srgb, CanvasText 14%, transparent));
    --tint: var(--color-background-secondary, color-mix(in srgb, CanvasText 4%, transparent));
    --ok: var(--color-text-success, #1f7a4d);
    --no: var(--color-text-danger, #b3261e);
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; background: transparent; color: var(--fg); font: 14px/1.4 var(--font-sans, system-ui, -apple-system, "Segoe UI", sans-serif); }
  #root { padding: 4px 2px 8px; }
  .head { color: var(--muted); font-size: 12px; margin: 0 2px 8px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 10px; }
  .card { position: relative; min-width: 0; background: var(--tint); border: 1px solid var(--line); border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; }
  /* Fixed-height photo box: the whole bottle or cover always fits, in every browser. */
  .pic { height: 170px; padding: 8px; background: #fff; display: flex; align-items: center; justify-content: center; overflow: hidden; }
  .pic img { display: block; max-width: 100%; max-height: 100%; width: auto; height: auto; object-fit: contain; }
  .detail .pic { height: 260px; }
  .top { position: absolute; top: 8px; left: 8px; font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 999px; background: var(--color-background-inverse, #1a1a1a); color: var(--color-text-inverse, #fff); }
  .body { padding: 8px 10px 10px; display: flex; flex-direction: column; gap: 4px; flex: 1; }
  .title { font-weight: 600; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .meta { color: var(--muted); font-size: 12px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-top: auto; padding-top: 4px; }
  .price { font-weight: 700; font-size: 15px; white-space: nowrap; }
  .badge { font-size: 11px; padding: 2px 7px; border-radius: 999px; border: 1px solid var(--line); white-space: nowrap; }
  .badge.in { color: var(--ok); border-color: color-mix(in srgb, var(--ok) 45%, transparent); }
  .badge.out { color: var(--no); border-color: color-mix(in srgb, var(--no) 45%, transparent); }
  button.buy { margin-top: 6px; width: 100%; font: inherit; font-weight: 600; padding: 7px 8px; border-radius: 8px; border: 1px solid var(--line); background: transparent; color: var(--fg); cursor: pointer; }
  button.buy:hover { background: var(--tint); }
  .detail { display: grid; grid-template-columns: minmax(140px, 220px) 1fr; gap: 14px; align-items: start; }
  @media (max-width: 480px) { .detail { grid-template-columns: 1fr; } }
  table.attrs { border-collapse: collapse; width: 100%; font-size: 13px; margin: 6px 0; }
  table.attrs td { padding: 3px 0; border-bottom: 1px solid var(--line); vertical-align: top; }
  table.attrs td:first-child { color: var(--muted); width: 40%; padding-right: 8px; }
  .shop { border: 1px solid var(--line); border-radius: 12px; padding: 10px 12px; margin-bottom: 10px; }
  .line { display: flex; gap: 10px; align-items: center; padding: 6px 0; border-bottom: 1px solid var(--line); }
  .line img { width: 44px; height: 56px; object-fit: contain; background: #fff; border-radius: 6px; }
  .small { font-size: 12px; color: var(--muted); }
  .empty { color: var(--muted); padding: 8px 2px; }
</style></head>
<body><div id="root"><div class="empty">Loading…</div></div>
<script type="module">
  import { App, applyDocumentTheme, applyHostStyleVariables, applyHostFonts } from "${APP_CLIENT}";
  const app = new App({ name: "Georgian Shops", version: "1.0.0" });
  const root = document.getElementById("root");

  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); for (const k of kids) if (k != null) n.append(k); return n; };
  const money = (p) => !p ? "" : p.currency === "GEL" ? Number(p.amount).toFixed(2) + " ₾" : Number(p.amount).toFixed(2) + " " + p.currency;
  const gel = (n) => money({ amount: n, currency: "GEL" });
  const open = (url) => app.openLink({ url }).catch(() => window.open(url, "_blank", "noopener"));
  const img = (src, alt) => src ? el("img", { src, alt: alt || "", loading: "lazy", referrerPolicy: "no-referrer" }) : null;
  const badge = (s) => s === false ? el("span", { className: "badge out", textContent: "Out of stock" }) : s ? el("span", { className: "badge in", textContent: "In stock" }) : null;
  const short = (d) => d ? d.split(", ").map((s) => s.split(": ")[1]).filter(Boolean).slice(0, 3).join(" · ") : "";
  const label = (k) => k === "abv_percent" ? "Alcohol" : k.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
  const message = (text) => root.replaceChildren(el("div", { className: "empty", textContent: text }));

  function grid(d) {
    const shops = d.shops || {};
    const names = [...new Set(d.results.map((r) => shops[r.merchant_id] || r.merchant_id))];
    root.replaceChildren(
      el("div", { className: "head", textContent: (d.heading || (d.picks ? "Top picks" : d.count + " product" + (d.count === 1 ? "" : "s"))) + " · " + names.join(", ") }),
      el("div", { className: "grid" }, ...d.results.map((r, i) => el("div", { className: "card" },
        d.picks && i === 0 && d.results.length > 1 ? el("span", { className: "top", textContent: "Top pick" }) : null,
        el("div", { className: "pic" }, img(r.image, r.title)),
        el("div", { className: "body" },
          el("div", { className: "title", textContent: r.title, title: r.title }),
          el("div", { className: "meta", textContent: [r.brand, short(r.details)].filter(Boolean).join(" · ") }),
          el("div", { className: "row" }, el("span", { className: "price", textContent: money(r.price) }), badge(r.in_stock)),
          el("button", { className: "buy", textContent: "View in shop", title: "Open on " + (shops[r.merchant_id] || "the shop's site"), onclick: () => open(r.url) }),
        ),
      ))),
    );
  }

  function product(p) {
    const rows = Object.entries(p.attributes || {}).map(([k, v]) => el("tr", {}, el("td", { textContent: label(k) }), el("td", { textContent: v })));
    const read = p.source && p.source.fetched_at ? new Date(p.source.fetched_at).toLocaleString() : "";
    root.replaceChildren(el("div", { className: "detail" },
      el("div", { className: "card" }, el("div", { className: "pic" }, img((p.images || [])[0], p.title))),
      el("div", {},
        el("div", { className: "title", style: "font-size:16px;-webkit-line-clamp:3", textContent: p.title }),
        el("div", { className: "meta", textContent: [p.brand, p.merchant_name].filter(Boolean).join(" · ") }),
        el("div", { className: "row", style: "margin:6px 0" }, el("span", { className: "price", textContent: money(p.price) }), badge(p.in_stock)),
        rows.length ? el("table", { className: "attrs" }, el("tbody", {}, ...rows)) : null,
        p.description ? el("p", { className: "small", textContent: p.description }) : null,
        el("button", { className: "buy", textContent: "Buy at " + (p.merchant_name || "the shop"), onclick: () => open(p.url) }),
        read ? el("div", { className: "small", style: "margin-top:6px", textContent: "Price and stock as read on " + read }) : null,
      )));
  }

  function deliveryText(d) {
    if (!d) return "";
    const one = (x) => x.area + ": " + (x.price_gel === 0 ? "free" : x.price_gel == null ? "see the shop" : gel(x.price_gel)) + ", " + x.eta;
    return Array.isArray(d) ? d.map(one).join(" · ") : "Delivery — " + one(d);
  }

  function checkout(d) {
    root.replaceChildren(...d.checkouts.map((c) => el("div", { className: "shop" },
      el("div", { className: "title", textContent: c.merchant || c.merchant_id }),
      ...c.items.map((i) => el("div", { className: "line" },
        img(i.image, i.title),
        el("div", { style: "flex:1;min-width:0" }, el("div", { textContent: i.title }), el("div", { className: "small", textContent: i.quantity + " × " + money(i.unit_price) })),
        el("button", { className: "buy", style: "width:auto;margin:0", textContent: "Open", onclick: () => open(i.url) }),
      )),
      el("div", { className: "row", style: "padding-top:8px" }, el("span", { textContent: "Subtotal" }), el("span", { className: "price", textContent: money(c.subtotal) })),
      el("div", { className: "small", textContent: deliveryText(c.delivery) }),
      c.age_restricted ? el("div", { className: "small", textContent: c.age_restricted.min_age + "+ only" }) : null,
      el("div", { className: "small", textContent: "You pay on the shop's own website." }),
    )));
  }

  // Tell the host our height right after drawing. The client also does this on its own,
  // but some sandboxes delay its animation-frame timer, which would leave the frame collapsed.
  function reportSize() {
    const de = document.documentElement, prev = de.style.height;
    de.style.height = "max-content";
    const height = Math.ceil(de.getBoundingClientRect().height);
    de.style.height = prev;
    app.sendSizeChanged({ width: Math.ceil(window.innerWidth), height }).catch(() => {});
  }

  function render(result) {
    draw(result);
    reportSize();
    for (const im of document.images) if (!im.complete) im.addEventListener("load", reportSize, { once: true });
  }

  function draw(result) {
    let d = result && result.structuredContent;
    if (!d) { try { d = JSON.parse(result.content[0].text); } catch { d = null; } }
    if (!d) return message("Nothing to show.");
    if (d.error) return message(d.message || "Something went wrong.");
    if (Array.isArray(d.results)) return d.results.length ? grid(d) : message("No matching products.");
    if (Array.isArray(d.checkouts)) return checkout(d);
    if (d.id && d.price) return product(d);
    message("Nothing to show.");
  }

  const applyTheme = (ctx) => {
    if (!ctx) return;
    if (ctx.theme) applyDocumentTheme(ctx.theme);
    if (ctx.styles && ctx.styles.variables) applyHostStyleVariables(ctx.styles.variables);
    if (ctx.styles && ctx.styles.css && ctx.styles.css.fonts) applyHostFonts(ctx.styles.css.fonts);
  };
  app.ontoolinput = () => { message("Searching the shops…"); reportSize(); };
  app.ontoolresult = render;
  app.onhostcontextchanged = applyTheme;
  await app.connect();
  applyTheme(app.getHostContext());
</script>
</body></html>`;

// The address carries a hash of the HTML, so every design change gets a new address and
// no client can keep showing an old cached copy.
const VIEW_BASE = "ui://georgian-shops/products";
export const VIEW_URI = `${VIEW_BASE}-${createHash("sha256").update(HTML).digest("hex").slice(0, 10)}`;

/** The view resource, with a CSP that allows the app client and the shops' image hosts. */
export function productView(): ResourceDef {
  return {
    uri: VIEW_URI,
    name: "Georgian Shops product view",
    description: "Product cards with photos, prices, stock and links to each shop's own page.",
    mimeType: "text/html;profile=mcp-app",
    // Clients that cached an older tool list still ask for an older address: serve them today's view.
    alsoAnswers: (uri) => uri === VIEW_BASE || uri.startsWith(VIEW_BASE + "-"),
    read: () => {
      const imageOrigins = new Set<string>();
      for (const p of loadCatalog()) for (const i of p.images.slice(0, 1)) { try { imageOrigins.add(new URL(i).origin); } catch { /* skip */ } }
      return {
        text: HTML,
        _meta: { ui: { csp: { resourceDomains: [new URL(APP_CLIENT).origin, ...imageOrigins] }, prefersBorder: false } },
      };
    },
  };
}
