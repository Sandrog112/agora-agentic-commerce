import { ArrowRight, Check, Minus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FAQ } from "@/components/faq/FAQ";
import { PricingTiers } from "@/components/pricing/PricingTiers";
import { CtaBand } from "@/components/sections/CtaBand";
import { PlaceholderBadge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Section, SectionHeader } from "@/components/ui/Section";
import { pricingFaqs } from "@/content/faqs";
import { pricingComparison, pricingTiers } from "@/content/pricing";
import { MERCHANT_CTA_HREF } from "@/content/site";
import { t } from "@/i18n";

export const metadata: Metadata = {
  title: t.meta.pricing.title,
  description: t.meta.pricing.description,
};

/** Pricing. Shoppers are free; merchants pick a plan. Leads to: book a call. */
export default function PricingPage() {
  const p = t.pricing;
  return (
    <>
      <section aria-labelledby="pricing-title" className="relative overflow-hidden">
        <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 -top-16" />
        <div className="container-page relative pt-16 pb-12 text-center sm:pt-24">
          <Reveal className="flex justify-center">
            <Eyebrow>{p.hero.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h1
              id="pricing-title"
              className="type-display mx-auto mt-4 max-w-[13em] text-fg"
            >
              {p.hero.title}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="type-lead-lg mx-auto mt-5 max-w-[31rem] text-fg-muted">{p.hero.lead}</p>
          </Reveal>

          <Reveal delay={0.15} className="mx-auto mt-10 max-w-2xl">
            <div className="flex flex-col items-center justify-between gap-3 rounded-[18px] border border-line bg-surface px-5 py-4 text-left sm:flex-row">
              <div>
                <p className="type-title text-fg">{p.shopperBanner.title}</p>
                <p className="type-body text-fg-muted">{p.shopperBanner.body}</p>
              </div>
              <Link
                href="/#connect"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-normal text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg"
              >
                {p.shopperBanner.link}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container-page pb-8">
        <PricingTiers />
      </div>

      <Section id="compare-plans" labelledBy="compare-plans-title">
        <Reveal>
          <div className="flex items-center gap-3">
            <h2 id="compare-plans-title" className="type-heading text-fg">
              {p.compareTitle}
            </h2>
            <PlaceholderBadge />
          </div>
          <div className="relative mt-6 overflow-x-auto rounded-[20px] border border-line bg-surface">
            <table className="type-body w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="px-5 py-4 font-normal text-fg-muted">
                    {p.feature}
                  </th>
                  {pricingTiers.map((tier) => (
                    <th key={tier.id} scope="col" className="px-5 py-4 font-normal text-fg">
                      {tier.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pricingComparison.map((row) => (
                  <tr key={row.label} className="border-b border-line last:border-b-0">
                    <th scope="row" className="px-5 py-3.5 font-normal text-fg-muted">
                      {row.label}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={i} className="px-5 py-3.5 text-fg">
                        {v === true ? (
                          <>
                            <Check aria-hidden className="size-4 text-accent" />
                            <span className="sr-only">{p.included}</span>
                          </>
                        ) : v === false ? (
                          <>
                            <Minus aria-hidden className="size-4 text-fg-subtle" />
                            <span className="sr-only">{p.notIncluded}</span>
                          </>
                        ) : (
                          v
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Section>

      <Section id="faq" labelledBy="pfaq-title" className="border-t border-line">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeader id="pfaq-title" eyebrow={p.faq.eyebrow} title={p.faq.title} />
          <Reveal>
            <FAQ items={pricingFaqs} />
          </Reveal>
        </div>
      </Section>

      <CtaBand title={p.final.title} lead={p.final.lead} primary={{ label: p.final.primary, href: MERCHANT_CTA_HREF }} />
    </>
  );
}
