"use client";

import { Lock, MousePointer2 } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { AgoraGlyph } from "@/components/chat/ChatParts";
import { ProductImage } from "@/components/product/ProductImage";
import { ShopLogo } from "@/components/product/ShopLogo";
import { howItWorksProductId } from "@/content/scenarios";
import { diagramShopIds, getProduct, getShop } from "@/content/shops";
import { fmt, t } from "@/i18n";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";

/** Starts once when scrolled into view; returns elapsed ms (Infinity for reduced motion). */
function useInViewClock(end: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const [ms, setMs] = useState(0);
  useEffect(() => {
    if (!inView || reduced) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      setMs(now - start);
      if (now - start < end) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, end]);
  return { ref, ms: reduced ? Number.POSITIVE_INFINITY : ms };
}

const frame = "relative h-48 overflow-hidden rounded-[16px] border border-line bg-bg";

export function AskVisual() {
  const text = t.home.how.visual.prompt;
  const { ref, ms } = useInViewClock(4000);
  const shown = text.slice(0, Math.max(0, Math.floor((ms - 300) / 45)));
  const done = shown.length >= text.length;
  return (
    <div ref={ref} className={cn(frame, "flex flex-col justify-end gap-2.5 p-4")} aria-hidden>
      <span className="h-2 w-2/5 rounded-full bg-fg-subtle/15" />
      <span className="h-2 w-3/5 rounded-full bg-fg-subtle/15" />
      <div className="mt-2 flex items-center gap-2 rounded-[12px] border border-line-strong bg-surface px-3 py-2.5 text-[13px] text-fg">
        <span className="min-h-5 flex-1">
          {shown}
          {!done && <span className="animate-caret ml-px inline-block h-3.5 w-px translate-y-0.5 bg-fg" />}
        </span>
        <span className={cn("size-6 rounded-[7px] transition-colors duration-300", done ? "bg-btn" : "bg-surface-3")} />
      </div>
    </div>
  );
}

export function SearchVisual() {
  const { ref, ms } = useInViewClock(3500);
  const nodes = diagramShopIds.map(getShop);
  const positions = [
    [16, 26],
    [50, 14],
    [84, 26],
    [16, 74],
    [50, 86],
    [84, 74],
  ];
  const lit = (i: number) => ms > 500 + i * 260;
  const count = nodes.filter((_, i) => lit(i)).length;
  return (
    <div ref={ref} className={frame} aria-hidden>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {positions.map(([x, y], i) => (
          <line
            key={i}
            x1="50"
            y1="50"
            x2={x}
            y2={y}
            stroke={lit(i) ? "var(--accent)" : "var(--line-strong)"}
            strokeWidth="0.6"
            strokeDasharray="2 2"
            vectorEffect="non-scaling-stroke"
            className={cn("transition-[stroke] duration-500", lit(i) && "animate-flow")}
            style={{ strokeWidth: 1.25 }}
          />
        ))}
      </svg>
      {nodes.map((s, i) => (
        <span
          key={s.id}
          className={cn(
            "absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border py-0.5 pr-2 pl-0.5 text-[10px] whitespace-nowrap transition-all duration-500",
            lit(i) ? "border-accent-line bg-surface text-fg" : "border-line bg-bg text-fg-subtle",
          )}
          style={{ left: `${positions[i][0]}%`, top: `${positions[i][1]}%` }}
        >
          <ShopLogo shop={s} className="size-5 rounded-full border-0" />
          {s.shortName ?? s.name}
        </span>
      ))}
      <span className="absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[14px] border border-line-strong bg-surface shadow-card">
        <AgoraGlyph className="h-4" />
      </span>
      <span className="absolute bottom-2.5 left-3 text-[11px] text-fg-subtle tabular-nums">
        {count < nodes.length ? t.home.how.visual.searching : fmt(t.home.how.visual.shopsFound, { count })}
      </span>
    </div>
  );
}

export function BuyVisual() {
  const { ref, ms } = useInViewClock(3500);
  const product = getProduct(howItWorksProductId);
  const shop = getShop(product.shopId);
  const hover = ms > 1100;
  const press = ms > 1900;
  return (
    <div ref={ref} className={cn(frame, "flex flex-col")} aria-hidden>
      <div className="flex items-center gap-2 border-b border-line px-3 py-2">
        <span className="flex gap-1">
          <span className="size-2 rounded-full bg-fg-subtle/25" />
          <span className="size-2 rounded-full bg-fg-subtle/25" />
        </span>
        <span className="flex flex-1 items-center gap-1.5 rounded-[7px] bg-surface px-2 py-1 text-[10px] text-fg-muted">
          <Lock className="size-2.5" />
          {shop.domain}
        </span>
      </div>
      <div className="flex flex-1 items-center gap-3 p-3.5">
        <div className="size-20 shrink-0 overflow-hidden rounded-[10px] border border-line">
          <ProductImage product={product} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-normal text-fg">{product.name}</p>
          <p className="mt-0.5 text-sm text-fg tabular-nums">{formatPrice(product.price, shop.currency)}</p>
          <div className="relative mt-2.5 inline-flex">
            <motion.span
              className="inline-flex h-7 items-center rounded-[8px] bg-btn px-3 text-[11px] font-normal text-on-btn"
              animate={{ scale: press && ms < 2150 ? 0.95 : 1, boxShadow: hover ? "0 0 0 4px var(--accent-soft)" : "0 0 0 0px transparent" }}
              transition={{ duration: 0.2 }}
            >
              {t.home.how.visual.checkout}
            </motion.span>
            <motion.span
              className="absolute -right-3 -bottom-3 text-fg drop-shadow"
              initial={false}
              animate={hover ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: 30, y: 22 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <MousePointer2 className="size-4 fill-bg" />
            </motion.span>
          </div>
        </div>
      </div>
      <p className="flex items-center gap-1.5 border-t border-line px-3.5 py-2 text-[11px] text-fg-subtle">
        <Lock className="size-3" />
        {t.home.how.visual.secure}
      </p>
    </div>
  );
}
