"use client";

import { Check, Lock } from "lucide-react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { AgoraGlyph, ChatFrame, ToolRow } from "@/components/chat/ChatParts";
import { ProductArt } from "@/components/product/ProductArt";
import { ProductCard } from "@/components/product/ProductCard";
import { merchantDemo } from "@/content/merchants";
import { getProducts, getShop, products } from "@/content/shops";
import { t } from "@/i18n";
import { formatNumber } from "@/lib/format";

/** Counts up to `to` once visible (jumps straight there for reduced motion). */
export function useCountUp(to: number, duration = 1.6) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- no animation: show the final value
      setValue(to);
      return;
    }
    const controls = animate(0, to, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduced, to, duration]);
  return { ref, value };
}

export function MerchantHeroVisual() {
  const shop = getShop(merchantDemo.shopId);
  const catalog = products.filter((p) => p.shopId === shop.id).slice(0, 6);
  const picks = getProducts(["fh-ridge-shell", "fh-trail-runner"]);
  const { ref, value } = useCountUp(merchantDemo.importedProducts);
  const v = t.merchants.hero.visual;

  return (
    <div className="relative mx-auto w-full max-w-[560px] md:h-[600px]" aria-hidden>
      {/* 1. The merchant's own website */}
      <motion.div
        className="relative w-[88%] rounded-[18px] border border-line bg-surface shadow-card md:absolute md:top-0 md:left-0 md:w-[74%]"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-2 border-b border-line px-3 py-2">
          <span className="flex gap-1">
            <span className="size-2 rounded-full bg-fg-subtle/25" />
            <span className="size-2 rounded-full bg-fg-subtle/25" />
            <span className="size-2 rounded-full bg-fg-subtle/25" />
          </span>
          <span className="flex flex-1 items-center gap-1.5 rounded-[7px] bg-bg px-2 py-1 text-[10px] text-fg-muted">
            <Lock className="size-2.5" />
            {shop.domain}
          </span>
          <span className="text-[10px] text-fg-subtle">{v.site}</span>
        </div>
        <div className="grid grid-cols-3 gap-2 p-3">
          {catalog.map((p) => (
            <div key={p.id} className="overflow-hidden rounded-[10px] border border-line">
              <div className="aspect-[4/3]">
                <ProductArt shape={p.art.shape} variant={p.art.variant} />
              </div>
              <div className="space-y-1 p-1.5">
                <span className="block h-1.5 w-4/5 rounded-full bg-fg-subtle/25" />
                <span className="block h-1.5 w-2/5 rounded-full bg-fg-subtle/15" />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 2. Agora catalog import */}
      <motion.div
        className="relative z-10 -mt-6 ml-auto w-fit md:absolute md:top-[54%] md:left-[-3%] md:mt-0 md:ml-0"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-3 rounded-[14px] border border-accent-line bg-surface px-3.5 py-3 shadow-card">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-surface-3">
            <AgoraGlyph className="h-3" />
          </span>
          <span>
            <span className="block text-[11px] text-fg-subtle">{v.catalog}</span>
            <span className="block text-[13px] text-fg">
              <span ref={ref} className="tabular-nums">
                {formatNumber(value)}
              </span>{" "}
              {v.imported}
            </span>
            <span className="mt-1 flex items-center gap-1 text-[11px] font-normal text-accent-text">
              <Check className="size-3" /> {v.synced}
            </span>
          </span>
        </div>
      </motion.div>

      {/* 3. Inside an assistant */}
      <motion.div
        className="relative mt-4 ml-auto w-[92%] md:absolute md:right-0 md:bottom-0 md:mt-0 md:w-[64%]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <ChatFrame
          title={v.assistants}
          badge={
            <span className="flex items-center gap-1.5 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-normal text-accent-text">
              <span className="size-1.5 rounded-full bg-accent" />
              {v.live}
            </span>
          }
          bodyClassName="flex flex-col gap-3 p-3.5"
        >
          <ToolRow source="agora" label={t.chat.searchedAgora} detail={shop.name} />
          <div className="grid grid-cols-2 gap-2">
            {picks.map((p) => (
              <ProductCard key={p.id} product={p} size="sm" />
            ))}
          </div>
        </ChatFrame>
      </motion.div>
    </div>
  );
}
