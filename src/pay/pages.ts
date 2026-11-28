// Our own pages in a bank payment (in open-banking terms, the payment initiation provider's pages).
// The order card and the assistant only ever link here, so links keep working whichever bank is used:
//   GET  /pay/<order>        choose your bank (skipped when only one is connected), then on to the bank
//   POST /pay/<order>        start the payment at the chosen bank and go to its approval page
//   GET  /pay/<order>/done   where the bank sends the buyer back: paid or not, then back to the chat
// startPaymentServer() serves these and the test bank on localhost for local (stdio) servers.

import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { handleBank, html, readBody, redirect } from "./bank.ts";
import { esc, tbilisi } from "./bank-pages.ts";
import { banks } from "./banks.ts";
import { paymentsConfig, setPublicBase } from "./config.ts";
import { beginBankPayment, orderById, refresh } from "./orders.ts";
import type { Order } from "./store.ts";

const gel = (n: number) => n.toFixed(2) + " ₾";
const testMode = () => paymentsConfig().mode === "sandbox";

function page(title: string, body: string, refreshSeconds?: number) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
${refreshSeconds ? `<meta http-equiv="refresh" content="${refreshSeconds}">` : ""}<title>${esc(title)} · Agent-Ready Georgia</title>
<style>
:root{--fg:#1b1b1b;--muted:#5f6368;--line:#e3e3e3;--bg:#faf9f5;--card:#fff;--accent:#1f4fbf;--ok:#1f7a4d;--no:#b3261e;--warn:#7a5200;--warnbg:#fff4d6}
@media (prefers-color-scheme:dark){:root{--fg:#ececec;--muted:#a3a3a3;--line:#333;--bg:#151515;--card:#1e1e1e;--accent:#8ab4ff;--ok:#5cc28e;--no:#ff8a80;--warn:#ffd27a;--warnbg:#3a2f12}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
.banner{background:var(--warnbg);color:var(--warn);text-align:center;font-weight:700;font-size:13px;padding:8px 16px}
main{max-width:460px;margin:28px auto;padding:0 16px}.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px}
.brand{font-weight:700;font-size:13px;color:var(--muted);margin-bottom:10px}h1{font-size:21px;margin:0 0 6px}.muted{color:var(--muted);font-size:14px}
.sum{display:flex;justify-content:space-between;gap:12px;padding:4px 0;font-size:15px}.sum.total{font-weight:800;font-size:18px;border-top:1px solid var(--line);margin-top:6px;padding-top:8px}
.bank{display:flex;align-items:center;justify-content:space-between;width:100%;font:inherit;font-weight:700;text-align:left;padding:14px 16px;margin-top:8px;border:1px solid var(--line);border-radius:12px;background:transparent;color:var(--fg);cursor:pointer}
.bank:hover{border-color:var(--accent)}.tag{font-size:11px;font-weight:700;color:var(--warn);border:1px solid var(--warn);border-radius:99px;padding:1px 7px}
.result{font-size:22px;font-weight:800;margin:0 0 6px}.ok{color:var(--ok)}.no{color:var(--no)}
a.btn{display:block;text-align:center;font-weight:700;padding:12px 16px;margin-top:12px;border-radius:12px;border:1px solid var(--line);color:var(--fg);text-decoration:none}
.spin{display:inline-block;width:14px;height:14px;border:2px solid var(--line);border-top-color:var(--fg);border-radius:50%;animation:s .8s linear infinite;vertical-align:-2px;margin-right:8px}@keyframes s{to{transform:rotate(360deg)}}
</style></head><body>${testMode() ? `<div class="banner">TEST MODE · test bank, made-up accounts, no real money</div>` : ""}<main>${body}</main></body></html>`;
}

const summary = (o: Order) => `${o.items.map(i => `<div class="sum"><span>${i.quantity} × ${esc(i.title)}</span><span>${gel(i.line_total)}</span></div>`).join("")}
${o.delivery_gel ? `<div class="sum"><span>Delivery</span><span>${gel(o.delivery_gel)}</span></div>` : ""}
<div class="sum total"><span>Total</span><span>${gel(o.total)}</span></div>`;

function choosePage(o: Order) {
  return page("Choose your bank", `<div class="card"><div class="brand">Agent-Ready Georgia · order ${esc(o.order_id)}</div>
<h1>Pay ${gel(o.total)} to ${esc(o.merchant)}</h1>
<p class="muted">Choose your bank. You'll approve the payment there, and the money goes straight to ${esc(o.merchant)}'s account.</p>
${summary(o)}
<form method="post">${banks().map(b => `<button class="bank" name="bank" value="${esc(b.id)}"><span>${esc(b.name)}</span>${b.test ? `<span class="tag">TEST</span>` : "<span>→</span>"}</button>`).join("")}</form>
<p class="muted" style="margin-top:14px">We never see your bank login or codes: you approve in your bank.</p></div>`);
}

function donePage(o: Order) {
  const body = o.status === "paid"
    ? `<p class="result ok">✓ Paid ${gel(o.total)}</p><p>to <b>${esc(o.merchant)}</b>${o.paid_from ? ` from ${esc(o.paid_from)}` : ""}. The shop has your order and delivery details.</p>
<p class="muted">Order ${esc(o.order_id)}${o.bank_reference ? ` · bank reference ${esc(o.bank_reference)}` : ""}${o.paid_at ? ` · ${esc(tbilisi(o.paid_at))}` : ""}</p>
<p><b>You can close this page and go back to the chat.</b> Your order card there shows the payment too.</p>`
    : o.status === "awaiting_approval"
      ? `<p class="result"><span class="spin"></span>Waiting for your bank…</p><p>If you haven't approved the payment yet, do it in your bank. This page updates by itself.</p><a class="btn" href="/pay/${esc(o.order_id)}">Open your bank again</a>`
      : `<p class="result no">Not paid</p><p>${esc(o.failure_reason ?? (o.status === "expired" ? "not approved in time" : o.status === "cancelled" ? "declined in the bank" : "the bank rejected it"))}. Nothing left your account.</p>
<p><b>Go back to the chat to try again.</b></p>`;
  return page(o.status === "paid" ? "Paid" : "Payment", `<div class="card"><div class="brand">Agent-Ready Georgia · order ${esc(o.order_id)}</div>${body}<details style="margin-top:12px"><summary class="muted">Order details</summary>${summary(o)}</details></div>`, o.status === "awaiting_approval" ? 3 : undefined);
}

const notFound = () => page("Not found", `<div class="card"><p class="result no">This payment link isn't valid</p><p>It may be old or mistyped. Go back to the chat and start the payment again.</p></div>`);

const psuIp = (req: IncomingMessage) => String(req.headers["x-forwarded-for"] ?? req.socket.remoteAddress ?? "").split(",")[0].trim() || undefined;

/** Answers /pay/… requests; returns false for anything else. */
export async function handlePay(req: IncomingMessage, res: ServerResponse, url: URL): Promise<boolean> {
  const m = url.pathname.match(/^\/pay\/(ORD-[0-9A-F]{8})(\/done)?\/?$/i);
  if (!m) return false;
  const id = m[1].toUpperCase();
  try {
    if (!orderById(id)) { html(res, 404, notFound()); return true; }
    if (m[2]) { const r = await refresh(id); html(res, 200, donePage(r!.o)); return true; }

    let bankId: string | undefined;
    if (req.method === "POST") bankId = new URLSearchParams(await readBody(req)).get("bank") ?? undefined;
    else {
      const r = await refresh(id);
      if (r!.o.status !== "awaiting_approval") { redirect(res, `/pay/${id}/done`, 302); return true; }
      // Already sent to a bank: back to it (the same payment while it still waits). One bank only: no need to choose.
      const all = banks();
      if (r!.o.bank_id) bankId = r!.o.bank_id;
      else if (all.length === 1) bankId = all[0].id;
      else { html(res, 200, choosePage(r!.o)); return true; }
    }
    const out = await beginBankPayment(id, bankId ?? "", psuIp(req));
    if ("done" in out) redirect(res, `/pay/${id}/done`, 303);
    else redirect(res, out.redirect, req.method === "POST" ? 303 : 302);
    return true;
  } catch (e: any) {
    console.error("payment page:", e.message);
    html(res, 502, page("Payment", `<div class="card"><p class="result no">Couldn't reach the bank</p><p>${esc(e.message)}</p><a class="btn" href="/pay/${esc(id)}">Try again</a></div>`));
    return true;
  }
}

/** For local stdio servers: serve the payment pages and the test bank on localhost, so links open in a browser. */
export function startPaymentServer(port: number) {
  const srv = createServer(async (req, res) => {
    const url = new URL(req.url || "/", "http://x");
    if (await handlePay(req, res, url)) return;
    if (await handleBank(req, res, url)) return;
    redirect(res, "/sandbox-bank", 302);
  });
  // Each local server serves its own pages (another one, maybe older code, may hold the port):
  // if the port is taken, take the next free one, so links always reach this server's code.
  let p = port;
  const listen = () => { setPublicBase(`http://localhost:${p}`); srv.listen(p, "127.0.0.1"); };
  srv.on("error", (e: any) => {
    if (e.code === "EADDRINUSE" && p < port + 9) { p++; listen(); }
    else console.error("payment pages:", e.message);
  });
  listen();
  srv.unref();
}
