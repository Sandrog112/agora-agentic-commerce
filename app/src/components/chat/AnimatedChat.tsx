"use client";

import { ArrowUp, Pause, Play } from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { heroConversations } from "@/content/scenarios";
import { getProducts } from "@/content/shops";
import { t } from "@/i18n";
import { cn } from "@/lib/cn";
import { AgoraGlyph, AssistantText, ChatFrame, ToolRow, UserBubble } from "./ChatParts";

const PHASES = ["typing", "sent", "searching", "found", "cards", "reply", "hold", "out"] as const;
type Phase = (typeof PHASES)[number];
const DURATION: Partial<Record<Phase, number>> = { sent: 550, searching: 1500, found: 600, cards: 1000, hold: 5200, out: 450 };
const next = (p: Phase): Phase => PHASES[Math.min(PHASES.indexOf(p) + 1, PHASES.length - 1)];

/**
 * Hero demo: someone asks an assistant for a product; the assistant searches Agora
 * and replies with product cards. Loops through `heroConversations` (sample data).
 * Pauses off-screen and on request; shows a still final frame for reduced motion.
 */
export function AnimatedChat({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [paused, setPaused] = useState(false);
  const [conv, setConv] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [typed, setTyped] = useState(0);
  const [replied, setReplied] = useState(0);

  const c = heroConversations[conv];
  const still = !!reduced; // reduced motion: show the finished conversation, no loop
  const idx = still ? PHASES.indexOf("hold") : PHASES.indexOf(phase);

  useEffect(() => {
    if (still || paused || !inView) return;
    let timer: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      timer =
        typed < c.prompt.length
          ? setTimeout(() => setTyped((n) => n + 1), 22 + (typed % 5) * 6)
          : setTimeout(() => setPhase("sent"), 450);
    } else if (phase === "reply") {
      timer =
        replied < c.reply.length
          ? setTimeout(() => setReplied((n) => Math.min(n + 3, c.reply.length)), 22)
          : setTimeout(() => setPhase("hold"), 60);
    } else if (phase === "out") {
      timer = setTimeout(() => {
        setConv((i) => (i + 1) % heroConversations.length);
        setTyped(0);
        setReplied(0);
        setPhase("typing");
      }, DURATION.out);
    } else {
      timer = setTimeout(() => setPhase(next(phase)), DURATION[phase] ?? 500);
    }
    return () => clearTimeout(timer);
  }, [still, paused, inView, phase, typed, replied, c.prompt.length, c.reply.length]);

  function jumpTo(i: number) {
    setConv(i);
    setTyped(0);
    setReplied(0);
    setPhase("typing");
  }

  const composerText = idx === 0 ? c.prompt.slice(0, typed) : "";
  const products = getProducts(c.productIds);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <ChatFrame
        title={t.chat.yourAssistant}
        badge={
          <span className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-2 py-1 text-[11px] text-fg-muted">
            <AgoraGlyph />
            {t.chat.agoraConnected}
          </span>
        }
        bodyClassName="relative"
        footer={
          <div className="border-t border-line p-3">
            <div className="flex items-center gap-2 rounded-[14px] border border-line-strong bg-bg/60 py-1.5 pr-1.5 pl-3.5">
              <p className="min-h-5 flex-1 truncate text-[13px] text-fg" aria-hidden>
                {composerText || <span className="text-fg-subtle">{t.chat.composerPlaceholder}</span>}
                {idx === 0 && !still && <span className="animate-caret ml-px inline-block h-4 w-px translate-y-[3px] bg-fg" />}
              </p>
              <span
                aria-hidden
                className={cn(
                  "flex size-7 items-center justify-center rounded-[9px] transition-colors duration-300",
                  idx === 0 && typed >= c.prompt.length ? "bg-btn text-on-btn" : "bg-surface-3 text-fg-subtle",
                )}
              >
                <ArrowUp className="size-3.5" />
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between px-0.5">
              <div className="flex items-center gap-1.5">
                {heroConversations.map((h, i) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => jumpTo(i)}
                    aria-label={h.prompt}
                    aria-pressed={i === conv}
                    className="group flex h-6 items-center px-0.5"
                  >
                    <span
                      className={cn(
                        "block h-1 rounded-full transition-all duration-300",
                        i === conv ? "w-6 bg-fg" : "w-3 bg-fg-subtle/40 group-hover:bg-fg-subtle",
                      )}
                    />
                  </button>
                ))}
              </div>
              {!still && (
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="flex h-6 items-center gap-1 rounded-md px-1.5 text-[11px] text-fg-subtle hover:text-fg"
                >
                  {paused ? <Play aria-hidden className="size-3" /> : <Pause aria-hidden className="size-3" />}
                  {paused ? t.common.play : t.common.pause}
                </button>
              )}
            </div>
          </div>
        }
      >
        <p className="sr-only">
          {t.chat.sampleConversation}: {c.prompt} — {c.reply}
        </p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={c.id}
            aria-hidden
            className="flex min-h-[452px] flex-col gap-3.5 p-4 sm:min-h-[468px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === "out" && !still ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <AnimatePresence>
              {idx >= 1 && (
                <motion.div key="user" initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.35 }}>
                  <UserBubble>{c.prompt}</UserBubble>
                </motion.div>
              )}
              {idx >= 2 && (
                <motion.div key="tool" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
                  <ToolRow
                    source="agora"
                    state={idx === 2 ? "running" : "done"}
                    label={idx === 2 ? c.searchingLabel : t.chat.searchedAgora}
                    detail={idx === 2 ? undefined : c.resultLabel}
                  />
                </motion.div>
              )}
              {idx >= 4 && (
                <motion.ul key="cards" className="scrollbar-none -mx-4 flex snap-x gap-2.5 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0">
                  {products.map((p, i) => (
                    <motion.li
                      key={p.id}
                      className="w-[138px] shrink-0 snap-start sm:w-auto"
                      initial={{ opacity: 0, y: 14, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.45, delay: still ? 0 : i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <ProductCard product={p} size="sm" />
                    </motion.li>
                  ))}
                </motion.ul>
              )}
              {idx >= 5 && (
                <motion.div key="reply" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                  <AssistantText>{idx >= 6 ? c.reply : c.reply.slice(0, replied)}</AssistantText>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </ChatFrame>
    </div>
  );
}
