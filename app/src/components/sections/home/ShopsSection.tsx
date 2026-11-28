"use client";

import { MessageSquare } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { CopyButton } from "@/components/ui/CopyButton";
import { RelativeTime } from "@/components/ui/RelativeTime";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import { getProducts, shops } from "@/content/shops";
import { fmt, fmtNodes, t } from "@/i18n";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";

export function ShopsSection() {
  const [active, setActive] = useState(shops[0].id);
  const shop = shops.find((s) => s.id === active) ?? shops[0];
  const preview = getProducts(shop.previewProductIds);

  return (
    <Section id="shops" labelledBy="shops-title" className="border-t border-line">
      <SectionHeader id="shops-title" eyebrow={t.home.shops.eyebrow} title={t.home.shops.title} lead={t.home.shops.lead} />

      <div className="mt-10 grid gap-2.5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Reveal>
          <ul aria-label={t.home.shops.listLabel} className="grid gap-2 sm:grid-cols-2">
            {shops.map((s) => {
              const on = s.id === active;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-controls="shop-preview"
                    onClick={() => setActive(s.id)}
                    className={cn(
                      "flex h-full w-full flex-col gap-3 rounded-[16px] border p-4 text-left transition-all duration-200",
                      on
                        ? "border-accent-line bg-surface shadow-[0_0_0_3px_var(--accent-soft)]"
                        : "border-line bg-surface/50 hover:border-line-strong hover:bg-surface",
                    )}
                  >
                    <span className="flex items-start gap-3">
                      <span
                        aria-hidden
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-[11px] border text-[15px] transition-colors",
                          on ? "border-accent-line bg-accent text-on-accent" : "border-line-strong bg-surface-2 text-fg",
                        )}
                      >
                        {s.name.charAt(0)}
                      </span>
                      <span className="min-w-0">
                        <span className="type-title block truncate text-fg">{s.name}</span>
                        <span className="type-caption block text-fg-muted">{s.category}</span>
                      </span>
                    </span>
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-fg-subtle">
                      <span className="text-fg-muted tabular-nums">{fmt(t.home.shops.products, { count: formatNumber(s.productCount) })}</span>
                      <span className="flex items-center gap-1.5">
                        <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                        {fmtNodes(t.home.shops.updated, { time: <RelativeTime iso={s.lastUpdated} /> })}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 px-1 text-[12px] text-fg-subtle">{t.home.shops.sampleNote}</p>
        </Reveal>

        <Reveal delay={0.08}>
          <div id="shop-preview" aria-live="polite" className="rounded-[24px] border border-line bg-surface/40 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-fg-muted">
                {fmtNodes(t.home.shops.from, { shop: <span className="font-normal text-fg">{shop.name}</span> })}
                <span className="text-fg-subtle"> · {shop.domain}</span>
              </p>
              <p className="text-[12px] text-fg-subtle">{shop.description}</p>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={shop.id}
                className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {preview.map((p) => (
                  <li key={p.id} className="min-w-0">
                    <ProductCard product={p} size="sm" showShop={false} />
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
            <div className="mt-4 flex items-center gap-2 rounded-[14px] border border-line bg-bg/60 p-2 pl-3">
              <MessageSquare aria-hidden className="size-4 shrink-0 text-fg-subtle" />
              <p className="min-w-0 flex-1 text-[13px] text-fg-muted">
                <span className="sr-only">{t.home.shops.askAbout}: </span>
                {shop.samplePrompt}
              </p>
              <CopyButton value={shop.samplePrompt} label={t.home.shops.askAbout} />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
