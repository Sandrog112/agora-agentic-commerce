"use client";

import { ArrowUpRight, MessageSquare } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { ShopLogo } from "@/components/product/ShopLogo";
import { CopyButton } from "@/components/ui/CopyButton";
import { RelativeTime } from "@/components/ui/RelativeTime";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import { getProducts, shops, totalProducts } from "@/content/shops";
import type { Shop, ShopField } from "@/content/types";
import { fmt, fmtNodes, t } from "@/i18n";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";

const FIELDS: ShopField[] = ["wine", "flowers", "books"];
/** Product cards shown per shop; the last tile says how many more there are. */
const SHOWN = 3;

const fieldTotal = (f: ShopField) => shops.filter((s) => s.field === f).reduce((n, s) => n + s.productCount, 0);

/**
 * The shops on Agora. Built to read as whole catalogs, not a shortlist: headline totals,
 * each shop's product count and what it sells, a few sample cards and a "+N more" tile.
 */
export function ShopsSection() {
  const [field, setField] = useState<ShopField>("wine");
  const visible = shops.filter((s) => s.field === field);
  const [active, setActive] = useState(shops[0].id);
  const shop = visible.find((s) => s.id === active) ?? visible[0];
  const sh = t.home.shops;

  return (
    <Section id="shops" labelledBy="shops-title" className="border-t border-line">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <SectionHeader id="shops-title" eyebrow={sh.eyebrow} title={sh.title} lead={sh.lead} />
        <Reveal delay={0.08}>
          <dl className="flex flex-wrap gap-x-7 gap-y-6 sm:gap-x-10">
            {[
              { value: formatNumber(totalProducts), label: sh.stats.products },
              { value: String(shops.length), label: sh.stats.shops },
              { value: "1", label: sh.stats.question },
            ].map((x) => (
              <div key={x.label} className="flex max-w-[9rem] flex-col-reverse">
                <dt className="mt-2 text-[12px] leading-snug text-fg-muted">{x.label}</dt>
                <dd className="type-figure text-3xl leading-none text-fg sm:text-5xl">{x.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <div role="group" aria-label={sh.fieldsLabel} className="mt-12 flex flex-wrap gap-2">
        {FIELDS.map((f) => {
          const on = f === field;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setField(f);
                setActive(shops.find((s) => s.field === f)!.id);
              }}
              className={cn(
                "inline-flex h-10 items-center gap-2.5 rounded-full border px-4 text-[14px] transition-colors",
                on ? "border-accent-line bg-accent text-on-accent" : "border-line bg-surface/50 text-fg-muted hover:border-line-strong hover:text-fg",
              )}
            >
              {sh.fields[f]}
              <span className={cn("text-[12px] tabular-nums", on ? "opacity-70" : "text-fg-subtle")}>
                {fmt(sh.fieldProducts, { count: formatNumber(fieldTotal(f)) })}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid gap-2.5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <Reveal>
          <ul aria-label={sh.listLabel} className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {visible.map((s) => {
              const on = s.id === active;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-controls="shop-preview"
                    onClick={() => setActive(s.id)}
                    className={cn(
                      "flex h-full w-full items-center gap-3 rounded-[16px] border p-3.5 text-left transition-all duration-200",
                      on
                        ? "border-accent-line bg-surface shadow-[0_0_0_3px_var(--accent-soft)]"
                        : "border-line bg-surface/50 hover:border-line-strong hover:bg-surface",
                    )}
                  >
                    <ShopLogo shop={s} className={cn("size-11 rounded-[11px] transition-shadow", on && "shadow-[0_0_0_2px_var(--accent)]")} />
                    <span className="min-w-0 flex-1">
                      <span className="type-title line-clamp-2 block leading-snug text-fg">{s.name}</span>
                      <span className="block text-[12px] text-fg-muted tabular-nums">
                        {fmt(sh.products, { count: formatNumber(s.productCount) })}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <div id="shop-preview" aria-live="polite" className="rounded-[24px] border border-line bg-surface/40 p-4 sm:p-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={shop.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <ShopHeader shop={shop} />
                <p className="mt-5 text-[12px] text-fg-subtle">{sh.aFew}</p>
                <ul className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                  {getProducts(shop.previewProductIds.slice(0, SHOWN)).map((p) => (
                    <li key={p.id} className="min-w-0">
                      <ProductCard product={p} size="sm" showShop={false} />
                    </li>
                  ))}
                  <li className="min-w-0">
                    <MoreTile shop={shop} />
                  </li>
                </ul>
              </motion.div>
            </AnimatePresence>
            <div className="mt-4 flex items-center gap-2 rounded-[14px] border border-line bg-bg/60 p-2 pl-3">
              <MessageSquare aria-hidden className="size-4 shrink-0 text-fg-subtle" />
              <p className="min-w-0 flex-1 text-[13px] text-fg-muted">
                <span className="sr-only">{sh.askAbout}: </span>
                {shop.samplePrompt}
              </p>
              <CopyButton value={shop.samplePrompt} label={sh.askAbout} />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/** Logo, name, link, what the shop is, and how big its catalog is. */
function ShopHeader({ shop }: { shop: Shop }) {
  const sh = t.home.shops;
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <ShopLogo shop={shop} className="size-12 rounded-[12px]" />
          <div className="min-w-0">
            <p className="type-title truncate text-fg">{shop.name}</p>
            <a
              href={`https://${shop.domain}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[12px] text-fg-muted hover:text-fg"
            >
              {fmt(sh.visit, { domain: shop.domain })}
              <ArrowUpRight aria-hidden className="size-3" />
              <span className="sr-only">{t.common.openInNewTab}</span>
            </a>
          </div>
        </div>
        <div className="text-right">
          <p className="type-figure text-3xl leading-none text-fg">{formatNumber(shop.productCount)}</p>
          <p className="mt-1 text-[12px] text-fg-muted">{sh.shopTotal}</p>
        </div>
      </div>
      <p className="mt-3 text-[13px] text-fg-muted">{shop.description}</p>
      {shop.breakdown && (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {shop.breakdown.map((b) => (
            <li key={b.label} className="rounded-full border border-line bg-bg/50 px-2.5 py-1 text-[12px] text-fg-muted">
              {b.label} <span className="text-fg tabular-nums">{formatNumber(b.count)}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-fg-subtle">
        <span aria-hidden className="size-1.5 rounded-full bg-accent" />
        {fmtNodes(sh.updated, { time: <RelativeTime iso={shop.lastUpdated} /> })}
      </p>
    </div>
  );
}

/** The last tile: how many more products this shop has. */
function MoreTile({ shop }: { shop: Shop }) {
  const sh = t.home.shops;
  const more = shop.productCount - SHOWN;
  return (
    <div className="flex h-full min-h-40 flex-col justify-center gap-2 rounded-[14px] border border-dashed border-accent-line bg-accent-soft p-3.5">
      <p className="type-figure text-3xl leading-none text-fg tabular-nums">{fmt(sh.more, { count: formatNumber(more) })}</p>
      <p className="text-[12px] leading-snug text-fg-muted">{fmt(sh.moreBody, { shop: shop.name })}</p>
    </div>
  );
}
