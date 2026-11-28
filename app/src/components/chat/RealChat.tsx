"use client";

import { ArrowUp, ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { Fragment, type ReactNode, type Ref } from "react";
import { ProductImage } from "@/components/product/ProductImage";
import { getProduct, getShop } from "@/content/shops";
import type { ActivityStep, ProductPanel, Transcript } from "@/content/types";
import { fmt, t } from "@/i18n";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { AgoraGlyph } from "./ChatParts";

/*
 * A chat window that looks like a real assistant conversation: the question, the
 * activity list ("Searched the web …"), the answer, and Agora's product card panel.
 * Every part fades in on the parent's "show" variant, at the delay the timeline gives,
 * so a slower `step` makes a side look slower.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

/** When each part of a transcript appears, in seconds after the parent shows. */
export function transcriptTimeline(tr: Transcript, base: number, step: number) {
  const user = base;
  const header = base + step;
  const steps = tr.activity.steps.map((_, i) => base + step * (2 + i));
  const answer = base + step * (2 + tr.activity.steps.length) + 0.25;
  const paragraphs = tr.answer.split(/\n\n+/).length;
  const panel = answer + paragraphs * 0.15 + 0.2;
  const done = tr.panel ? panel + tr.panel.picks.length * 0.12 + 0.3 : answer + paragraphs * 0.15;
  return { user, header, steps, answer, panel, done };
}

function Appear({ at, children, className, y = 6 }: { at: number; children: ReactNode; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.4, delay: at, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * The chat window. With `heightClass` it has that fixed height and the conversation scrolls inside
 * it, like a chat app (`bodyRef` is the scrolling part); without it, it grows with its content.
 */
export function ChatWindow({
  title,
  children,
  heightClass,
  bodyRef,
}: {
  title: string;
  children: ReactNode;
  heightClass?: string;
  bodyRef?: Ref<HTMLDivElement>;
}) {
  const r = t.chat.real;
  return (
    <div className={cn("flex min-w-0 flex-col overflow-hidden rounded-[16px] border border-line bg-bg", heightClass ?? "h-full")}>
      <div className="flex items-center gap-1 border-b border-line px-4 py-2.5 text-[13px] text-fg-muted">
        <span className="truncate">{title}</span>
        <ChevronDown aria-hidden className="size-3.5 shrink-0" />
      </div>
      <div
        ref={bodyRef}
        className={cn(
          "flex flex-1 flex-col gap-4 px-4 py-5 sm:px-5",
          heightClass && "scrollbar-none min-h-0 overflow-y-auto overscroll-contain [mask-image:linear-gradient(to_bottom,transparent,black_20px,black_calc(100%-12px),transparent)]",
        )}
      >
        {children}
      </div>
      <div aria-hidden className="mx-3 mb-3 flex items-center justify-between rounded-[12px] border border-line-strong bg-surface px-3.5 py-2.5 text-[13px] text-fg-subtle">
        {r.reply}
        <span className="flex size-6 items-center justify-center rounded-[7px] bg-surface-3">
          <ArrowUp className="size-3.5" />
        </span>
      </div>
    </div>
  );
}

export function UserMessage({ at, children }: { at: number; children: ReactNode }) {
  return (
    <Appear at={at} className="flex justify-end">
      <p className="max-w-[88%] rounded-[14px] bg-surface-3 px-4 py-2.5 text-[13.5px] leading-relaxed text-fg">
        <span className="sr-only">{t.chat.you}: </span>
        {children}
      </p>
    </Appear>
  );
}

export function Activity({ summary, steps, at }: { summary: string; steps: ActivityStep[]; at: { header: number; steps: number[] } }) {
  return (
    <div>
      <Appear at={at.header}>
        <p className="flex items-center gap-1 text-[13px] text-fg-muted">
          {summary}
          <ChevronDown aria-hidden className="size-3.5" />
        </p>
      </Appear>
      <ul className="mt-2 overflow-hidden rounded-[12px] border border-line">
        {steps.map((s, i) => (
          <motion.li
            key={i}
            className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 border-t border-line px-3.5 py-2.5 text-[12.5px] first:border-t-0"
            variants={{
              hidden: { opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 },
              show: {
                opacity: 1,
                height: "auto",
                paddingTop: 10,
                paddingBottom: 10,
                transition: { duration: 0.35, delay: at.steps[i], ease: EASE },
              },
            }}
          >
            {s.thought ? (
              <span className="text-fg-muted">{s.detail}</span>
            ) : (
              <>
                <span className="shrink-0 text-fg-subtle">{s.label}</span>
                <span className={cn("max-w-full min-w-0 truncate", s.link ? "text-fg-muted underline underline-offset-2" : "text-fg")}>{s.detail}</span>
                {!s.link && <ChevronRight aria-hidden className="size-3 shrink-0 text-fg-subtle" />}
              </>
            )}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/** Inline **bold**. */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-fg">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** The answer, in the serif text assistants answer in: paragraphs, bullets and bold. */
export function Answer({ text, at }: { text: string; at: number }) {
  return (
    <div className="flex flex-col gap-3 font-serif text-[14.5px] leading-[1.6] text-fg/90">
      <span className="sr-only">{t.chat.assistant}: </span>
      {text.split(/\n\n+/).map((block, i) => {
        const lines = block.split("\n");
        const bullets = lines.filter((l) => l.startsWith("- "));
        const head = lines.filter((l) => !l.startsWith("- "));
        return (
          <Appear key={i} at={at + i * 0.15}>
            {head.length > 0 && (
              <p>
                <Inline text={head.join(" ")} />
              </p>
            )}
            {bullets.length > 0 && (
              <ul className="mt-1 list-disc space-y-1 pl-5 marker:text-fg-subtle">
                {bullets.map((b) => (
                  <li key={b}>
                    <Inline text={b.slice(2)} />
                  </li>
                ))}
              </ul>
            )}
          </Appear>
        );
      })}
    </div>
  );
}

/** Agora's product card panel, as it appears under the answer. */
export function Panel({ panel, at }: { panel: ProductPanel; at: number }) {
  const r = t.chat.real;
  return (
    <Appear at={at}>
      <p className="flex items-center gap-1.5 text-[11.5px] text-fg-subtle">
        <AgoraGlyph className="h-2.5" />
        {r.panelSource}
      </p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[14px] leading-snug font-semibold text-fg">{panel.title}</p>
          <p className="mt-0.5 text-[11.5px] text-fg-subtle">{panel.subtitle}</p>
        </div>
        <div aria-hidden className="flex items-center gap-1.5 text-[11px]">
          <span className="inline-flex rounded-[7px] border border-line-strong p-0.5">
            <span className="rounded-[5px] bg-btn px-2 py-0.5 text-on-btn">{r.cards}</span>
            <span className="px-2 py-0.5 text-fg-muted">{r.compare}</span>
          </span>
          <span className="rounded-[7px] border border-line-strong px-2 py-1 text-fg-muted">{fmt(r.seeAll, { count: panel.total })}</span>
        </div>
      </div>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {panel.picks.map((p, i) => (
          <motion.li
            key={p.productId}
            className="min-w-0"
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0, transition: { duration: 0.4, delay: at + 0.15 + i * 0.12, ease: EASE } },
            }}
          >
            <PanelCard productId={p.productId} reason={p.reason} top={i === 0} />
          </motion.li>
        ))}
      </ul>
      {panel.chips && (
        <div aria-hidden className="mt-3 flex flex-wrap gap-1.5">
          {panel.chips.map((c) => (
            <span key={c} className="rounded-full border border-line-strong px-2.5 py-1 text-[11px] text-fg-muted">
              {c}
            </span>
          ))}
        </div>
      )}
    </Appear>
  );
}

function PanelCard({ productId, reason, top }: { productId: string; reason: string; top: boolean }) {
  const r = t.chat.real;
  const p = getProduct(productId);
  const shop = getShop(p.shopId);
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[12px] border border-line bg-surface">
      <div className="relative aspect-[4/5] overflow-hidden bg-white">
        <ProductImage product={p} />
        {top && <span className="absolute top-1.5 left-1.5 rounded-[5px] bg-white px-1.5 py-0.5 text-[9.5px] font-semibold text-neutral-900 shadow-sm">{r.topPick}</span>}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-2.5">
        <p className="text-[10.5px] leading-tight text-accent-text">{reason}</p>
        <h4 className="line-clamp-2 text-[12px] leading-snug font-semibold text-fg">{p.name}</h4>
        <p className="truncate text-[10.5px] text-fg-subtle">{shop.name}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-1 pt-1.5">
          <span className="text-[12.5px] font-semibold text-fg tabular-nums">{formatPrice(p.price, shop.currency)}</span>
          <span className="rounded-full border border-pos-line px-1.5 text-[9.5px] leading-4 text-pos">{t.product.inStock}</span>
        </div>
        <span aria-hidden className="mt-1.5 rounded-[8px] border border-line-strong py-1.5 text-center text-[11px] font-semibold text-fg">
          {r.addToBasket}
        </span>
        <span aria-hidden className="inline-flex items-center gap-0.5 text-[10.5px] text-accent-text">
          {t.product.viewInShop}
          <ArrowUpRight className="size-3" />
        </span>
      </div>
    </article>
  );
}
