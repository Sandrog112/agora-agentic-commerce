"use client";

import { Globe } from "lucide-react";
import { useState } from "react";
import { AgoraGlyph } from "@/components/chat/ChatParts";
import { ChatScreen } from "@/components/chat/ChatScreen";
import { PlaceholderBadge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import { panelId, tabId, Tabs } from "@/components/ui/Tabs";
import { scenarios } from "@/content/scenarios";
import { t } from "@/i18n";

const PREFIX = "compare";

export function Comparison() {
  const [active, setActive] = useState(scenarios[0].id);
  const s = scenarios.find((x) => x.id === active) ?? scenarios[0];
  const anyPlaceholder = s.metrics.some((m) => m.placeholder);

  return (
    <Section id="compare" labelledBy="compare-title" className="border-t border-line">
      <SectionHeader
        id="compare-title"
        eyebrow={t.home.compare.eyebrow}
        title={t.home.compare.title}
        lead={t.home.compare.lead}
        align="center"
        className="mx-auto"
      />

      <Reveal className="mt-10 flex justify-center">
        <Tabs
          idPrefix={PREFIX}
          label={t.home.compare.tabsLabel}
          value={active}
          onChange={setActive}
          items={scenarios.map((x) => ({ id: x.id, label: x.tabLabel }))}
        />
      </Reveal>

      <div
        role="tabpanel"
        id={panelId(PREFIX, s.id)}
        aria-labelledby={tabId(PREFIX, s.id)}
        tabIndex={0}
        className="mt-8 rounded-[24px] outline-offset-4"
      >
        <div className="grid gap-2.5 md:grid-cols-2" key={s.id}>
          <ChatScreen
            title={t.home.compare.without}
            subtitle={t.home.compare.withoutSub}
            tone="muted"
            source="web"
            badge={<Globe aria-hidden className="size-4 text-fg-subtle" />}
            prompt={s.prompt}
            messages={s.without.messages}
            screenshot={s.without.screenshot}
          />
          <ChatScreen
            title={t.home.compare.with}
            subtitle={t.home.compare.withSub}
            tone="accent"
            source="agora"
            badge={<AgoraGlyph className="h-3" />}
            prompt={s.prompt}
            messages={s.with.messages}
            screenshot={s.with.screenshot}
          />
        </div>

        <div className="mt-2.5 rounded-[20px] border border-line bg-surface p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="type-title text-fg">{t.home.compare.metricsTitle}</h3>
            {anyPlaceholder && <p className="text-[12px] text-fg-subtle">{t.home.compare.metricsNote}</p>}
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {s.metrics.map((m) => (
              <div key={m.id} className="rounded-[14px] border border-line bg-bg/50 p-3.5">
                <dt className="flex flex-wrap items-start justify-between gap-x-2 gap-y-1.5 text-[12px] leading-snug text-fg-muted">
                  <span>{m.label}</span>
                  {m.placeholder && <PlaceholderBadge className="shrink-0" />}
                </dt>
                <dd className="mt-3 grid gap-1.5">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-[11px] text-fg-subtle">{t.home.compare.withoutShort}</span>
                    <span className="text-right text-sm text-fg-muted tabular-nums">{m.without}</span>
                  </span>
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-[11px] text-fg-muted">
                      <span aria-hidden className="h-1 w-2.5 rounded-full bg-accent" />
                      {t.home.compare.withShort}
                    </span>
                    <span className="type-figure text-2xl leading-none text-fg">{m.with}</span>
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
