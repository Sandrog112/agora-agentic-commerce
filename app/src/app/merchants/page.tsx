import { ArrowRight, ChartColumn, Check, Radar, RefreshCw, Store } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChatScreen } from "@/components/chat/ChatScreen";
import { AgoraGlyph } from "@/components/chat/ChatParts";
import { FAQ } from "@/components/faq/FAQ";
import { CtaBand } from "@/components/sections/CtaBand";
import { MerchantForm } from "@/components/sections/merchants/MerchantForm";
import { MerchantHeroVisual } from "@/components/sections/merchants/MerchantHeroVisual";
import { OnboardingSteps } from "@/components/sections/merchants/OnboardingSteps";
import { ReportMock } from "@/components/sections/merchants/ReportMock";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Section, SectionHeader } from "@/components/ui/Section";
import { merchantFaqs } from "@/content/faqs";
import { merchantChat } from "@/content/merchants";
import { MERCHANT_CTA_HREF } from "@/content/site";
import { t } from "@/i18n";

export const metadata: Metadata = {
  title: t.meta.merchants.title,
  description: t.meta.merchants.description,
};

const benefitIcons = [Radar, ChartColumn, Store, RefreshCw];

/** Merchants. Leads to one action: book a call (the form at #book). */
export default function MerchantsPage() {
  const m = t.merchants;
  return (
    <>
      {/* Hero */}
      <section aria-labelledby="merchants-title" className="relative overflow-hidden">
        <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 -top-16" />
        <div
          aria-hidden
          className="pointer-events-none absolute top-40 right-[-15%] h-[520px] w-[720px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
        />
        <div className="container-page relative grid items-center gap-14 pt-14 pb-20 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 lg:pt-24 lg:pb-28">
          <div className="max-w-xl">
            <Reveal>
              <Eyebrow>{m.hero.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1
                id="merchants-title"
                className="type-display mt-4 max-w-[13em] text-fg"
              >
                {m.hero.title}
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="type-lead-lg mt-5 max-w-[31rem] text-fg-muted">{m.hero.lead}</p>
            </Reveal>
            <Reveal delay={0.18} className="mt-7 flex flex-wrap gap-2.5">
              <ButtonLink href="#book" size="lg">
                {m.hero.primary}
                <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href="/pricing/" size="lg" variant="secondary">
                {m.hero.secondary}
              </ButtonLink>
            </Reveal>
            <Reveal delay={0.24}>
              <ul className="mt-9 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-6">
                {m.hero.points.map((p) => (
                  <li key={p} className="type-body flex items-center gap-2 text-fg-muted">
                    <Check aria-hidden className="size-4 text-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <MerchantHeroVisual />
        </div>
      </section>

      {/* Onboarding */}
      <Section id="onboarding" labelledBy="onboarding-title" className="border-t border-line">
        <SectionHeader id="onboarding-title" eyebrow={m.onboarding.eyebrow} title={m.onboarding.title} lead={m.onboarding.lead} />
        <OnboardingSteps />
      </Section>

      {/* Inside the assistant */}
      <Section id="inside" labelledBy="inside-title" className="border-t border-line">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <SectionHeader id="inside-title" eyebrow={m.inside.eyebrow} title={m.inside.title} lead={m.inside.lead} />
            <ul className="mt-10 flex flex-col gap-2.5">
              {m.inside.callouts.map((c, i) => (
                <Reveal as="li" key={c.title} delay={i * 0.08} className="flex gap-4 rounded-[16px] border border-line bg-surface/60 p-4">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-[12px] text-on-accent tabular-nums">
                    {i + 1}
                  </span>
                  <span>
                    <span className="type-title block text-fg">{c.title}</span>
                    <span className="type-body mt-0.5 block text-fg-muted">{c.body}</span>
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={0.1}>
            <ChatScreen
              title={t.chat.yourAssistant}
              badge={
                <span className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-2 py-1 text-[11px] text-fg-muted">
                  <AgoraGlyph />
                  {t.chat.agoraConnected}
                </span>
              }
              source="agora"
              prompt={merchantChat.prompt}
              messages={merchantChat.messages}
            />
          </Reveal>
        </div>
      </Section>

      {/* What you get + reports */}
      <Section id="reports" labelledBy="benefits-title" className="border-t border-line">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <SectionHeader id="benefits-title" eyebrow={m.benefits.eyebrow} title={m.benefits.title} lead={m.benefits.lead} />
            <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {m.benefits.items.map((b, i) => {
                const Icon = benefitIcons[i];
                return (
                  <Reveal as="li" key={b.title} delay={i * 0.06}>
                    <span className="flex size-9 items-center justify-center rounded-[10px] border border-line-strong bg-surface">
                      <Icon aria-hidden className="size-4 text-accent" />
                    </span>
                    <h3 className="type-title mt-4 text-fg">{b.title}</h3>
                    <p className="type-body mt-1.5 text-fg-muted">{b.body}</p>
                  </Reveal>
                );
              })}
            </ul>
          </div>
          <Reveal delay={0.1} className="lg:pt-4">
            <ReportMock />
          </Reveal>
        </div>
      </Section>

      {/* Pricing teaser */}
      <div className="container-page">
        <Reveal className="flex flex-col items-start justify-between gap-4 rounded-[22px] border border-line bg-surface px-6 py-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="type-title text-fg">{m.pricingTeaser.title}</p>
            <p className="type-body mt-0.5 text-fg-muted">{m.pricingTeaser.body}</p>
          </div>
          <Link
            href="/pricing/"
            className="inline-flex items-center gap-1.5 text-sm font-normal text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg"
          >
            {m.pricingTeaser.link}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </Reveal>
      </div>

      {/* Form */}
      <Section id="book" labelledBy="book-title">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeader id="book-title" eyebrow={m.form.eyebrow} title={m.form.title} lead={m.form.lead} />
          <Reveal delay={0.08}>
            <MerchantForm />
          </Reveal>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" labelledBy="mfaq-title" className="border-t border-line">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeader id="mfaq-title" eyebrow={m.faq.eyebrow} title={m.faq.title} />
          <Reveal>
            <FAQ items={merchantFaqs} />
          </Reveal>
        </div>
      </Section>

      <CtaBand
        title={m.final.title}
        lead={m.final.lead}
        primary={{ label: m.final.primary, href: MERCHANT_CTA_HREF }}
        secondary={{ label: m.final.secondary, href: "/pricing/" }}
      />
    </>
  );
}
