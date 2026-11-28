"use client";

import { Check, FileText, Globe, X } from "lucide-react";
import { motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { AgoraGlyph } from "@/components/chat/ChatParts";
import { Activity, Answer, ChatWindow, Panel, transcriptTimeline, UserMessage } from "@/components/chat/RealChat";
import { ShopLogo } from "@/components/product/ShopLogo";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import { panelId, tabId, Tabs } from "@/components/ui/Tabs";
import { scenarios } from "@/content/scenarios";
import { shops } from "@/content/shops";
import type { Scenario } from "@/content/types";
import { fmt, t } from "@/i18n";
import { cn } from "@/lib/cn";

const PREFIX = "compare";
const EASE = [0.22, 1, 0.36, 1] as const;
const VIEW = { once: true, margin: "0px 0px -80px 0px" } as const;

type Side = "without" | "with";

/**
 * "Without Agora vs with Agora": one question, two answers side by side.
 * Each side is one card: verdict, the assistant's answer, then what the buyer gets, row by row.
 * On wide screens the two cards share rows (CSS subgrid), so every row lines up across.
 */
export function Comparison() {
  const [active, setActive] = useState(scenarios[0].id);
  const s = scenarios.find((x) => x.id === active) ?? scenarios[0];
  const measured = s.metrics.filter((m) => !m.placeholder);
  const c = t.home.compare;

  return (
    <Section id="compare" labelledBy="compare-title" className="border-t border-line">
      <SectionHeader id="compare-title" eyebrow={c.eyebrow} title={c.title} lead={c.lead} align="center" className="mx-auto" />

      <Reveal className="mt-10 flex justify-center">
        <Tabs
          idPrefix={PREFIX}
          label={c.tabsLabel}
          value={active}
          onChange={setActive}
          items={scenarios.map((x) => ({ id: x.id, label: x.tabLabel }))}
        />
      </Reveal>

      <div
        key={s.id}
        role="tabpanel"
        id={panelId(PREFIX, s.id)}
        aria-labelledby={tabId(PREFIX, s.id)}
        tabIndex={0}
        className="mt-8 rounded-[24px] outline-offset-4"
      >
        <div
          className="grid gap-3 md:grid-cols-2 md:gap-y-0"
          style={{ gridTemplateRows: `repeat(${3 + s.outcomes.length}, auto)` }}
        >
          <SideCard side="without" scenario={s} />
          <SideCard side="with" scenario={s} />
        </div>

        {measured.length > 0 && (
          <div className="mt-3 rounded-[20px] border border-line bg-surface p-4 sm:p-5">
            <h3 className="type-title text-fg">{c.metricsTitle}</h3>
            <dl className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
              {measured.map((m) => (
                <div key={m.id} className="rounded-[14px] border border-line bg-bg/50 p-3.5">
                  <dt className="text-[12px] leading-snug text-fg-muted">{m.label}</dt>
                  <dd className="mt-3 grid gap-1.5">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="text-[11px] text-fg-subtle">{c.withoutShort}</span>
                      <span className="text-sm text-fg-muted tabular-nums">{m.without}</span>
                    </span>
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="text-[11px] text-fg-muted">{c.withShort}</span>
                      <span className="type-figure text-2xl leading-none text-fg">{m.with}</span>
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </Section>
  );
}

function SideCard({ side, scenario }: { side: Side; scenario: Scenario }) {
  const c = t.home.compare;
  const good = side === "with";
  const chat = good ? scenario.with : scenario.without;
  const rows = 3 + scenario.outcomes.length;
  // The "without" side plays slower: it's searching the web page by page.
  const step = good ? 0.16 : 0.42;
  const base = 0.9;
  const tl = transcriptTimeline(chat, base, step);
  const answerDone = tl.done;

  return (
    <motion.article
      aria-label={good ? c.with : c.without}
      className={cn(
        "min-w-0 overflow-hidden rounded-[22px] border bg-surface md:grid md:grid-cols-1 md:grid-rows-subgrid",
        good ? "border-accent-line shadow-[0_0_0_4px_var(--accent-soft)]" : "border-line",
      )}
      style={{ gridRow: `span ${rows}` }}
      initial="hidden"
      whileInView="show"
      viewport={VIEW}
      variants={{
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: good ? 0.75 : 0.7, ease: EASE } },
      }}
    >
      {/* 1. Verdict */}
      <header className={cn("flex items-center gap-3 border-b px-5 py-4", good ? "border-accent-line bg-accent-soft" : "border-neg-line bg-neg-soft")}>
        <span
          aria-hidden
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-full border",
            good ? "border-accent-line bg-surface" : "border-neg-line bg-surface text-neg",
          )}
        >
          {good ? <AgoraGlyph className="h-3" /> : <Globe className="size-4" />}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="type-title text-fg">{good ? c.with : c.without}</h3>
          <p className="truncate text-[12px] text-fg-muted">{good ? c.withSub : c.withoutSub}</p>
        </div>
        <motion.span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-normal",
            good ? "border-accent bg-accent text-on-accent" : "border-neg-line bg-surface text-neg",
          )}
          variants={{
            hidden: { opacity: 0, scale: 0.85 },
            show: { opacity: 1, scale: 1, transition: { duration: 0.4, delay: answerDone + 0.4, ease: EASE } },
          }}
        >
          {good ? <Check aria-hidden className="size-3.5" /> : <X aria-hidden className="size-3.5" />}
          {good ? c.withVerdict : c.withoutVerdict}
        </motion.span>
      </header>

      {/* 2. Which shops it reached */}
      <ShopsReached good={good} reached={scenario.webShopIds} delay={good ? tl.steps[1] : tl.steps[tl.steps.length - 1]} />

      {/* 3. The conversation, as it looks in the assistant */}
      <div className="flex min-w-0 flex-col gap-3 px-4 py-4 sm:px-5">
        <ChatWindow title={scenario.chatTitle}>
          <UserMessage at={tl.user}>{scenario.prompt}</UserMessage>
          <Activity summary={chat.activity.summary} steps={chat.activity.steps} at={{ header: tl.header, steps: tl.steps }} />
          <Answer text={chat.answer} at={tl.answer} />
          {chat.panel && <Panel panel={chat.panel} at={tl.panel} />}
        </ChatWindow>
        {!good && (
          <Staggered delay={answerDone} className="mt-auto">
            <p className="flex items-center gap-2.5 rounded-[14px] border border-dashed border-neg-line bg-neg-soft/50 px-4 py-3.5 text-[13px] text-fg-muted">
              <FileText aria-hidden className="size-4 shrink-0 text-neg" />
              {c.textOnly}
            </p>
          </Staggered>
        )}
      </div>

      {/* 4. What you get, row by row */}
      {scenario.outcomes.map((o, i) => (
        <motion.div
          key={o.id}
          className={cn("flex items-start gap-3 border-t px-5 py-3", good ? "border-accent-line/60 bg-accent-soft/40" : "border-line bg-bg/40")}
          variants={{
            hidden: { opacity: 0, x: good ? 8 : -8 },
            show: { opacity: 1, x: 0, transition: { duration: 0.4, delay: answerDone + 0.6 + i * 0.12, ease: EASE } },
          }}
        >
          <span
            aria-hidden
            className={cn(
              "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
              good ? "bg-accent text-on-accent" : "border border-neg-line text-neg",
            )}
          >
            {good ? <Check className="size-3" strokeWidth={3} /> : <X className="size-3" strokeWidth={2.5} />}
          </span>
          <p className="min-w-0 text-[13px] leading-snug">
            <span className="block text-[11px] tracking-wide text-fg-subtle uppercase">{o.label}</span>
            <span className={good ? "text-fg" : "text-fg-muted"}>{good ? o.with : o.without}</span>
          </p>
        </motion.div>
      ))}
    </motion.article>
  );
}

function Staggered({ children, delay, className }: { children: ReactNode; delay: number; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 8 },
        show: { opacity: 1, y: 0, transition: { duration: 0.45, delay, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}

/** Every shop on Agora as a logo: the ones this side reached light up. */
function ShopsReached({ good, reached, delay }: { good: boolean; reached: string[]; delay: number }) {
  const c = t.home.compare;
  const lit = new Set(good ? shops.map((x) => x.id) : reached);
  const count = fmt(c.shopsOf, { n: lit.size, total: shops.length });
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[11px] tracking-wide text-fg-subtle uppercase">{c.shopsChecked}</p>
        <motion.p
          className={cn("text-[13px] tabular-nums", good ? "text-fg" : "text-neg")}
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: delay + 0.4 } } }}
        >
          {count}
        </motion.p>
      </div>
      <ul aria-label={`${c.shopsChecked}: ${count}`} className="mt-3 flex flex-wrap gap-1.5">
        {shops.map((x, i) => {
          const on = lit.has(x.id);
          return (
            <motion.li
              key={x.id}
              title={x.name}
              className={cn(!on && "grayscale")}
              variants={{
                hidden: { opacity: 0.18, scale: 0.9 },
                show: {
                  opacity: on ? 1 : 0.22,
                  scale: 1,
                  transition: { duration: 0.35, delay: delay + (good ? i * 0.04 : on ? 0.3 : 0), ease: EASE },
                },
              }}
            >
              <ShopLogo shop={x} className="size-7 rounded-[7px]" />
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
