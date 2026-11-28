import type { Metadata } from "next";
import { FAQ } from "@/components/faq/FAQ";
import { CtaBand } from "@/components/sections/CtaBand";
import { Comparison } from "@/components/sections/home/Comparison";
import { ConnectAssistant } from "@/components/sections/home/ConnectAssistant";
import { Hero } from "@/components/sections/home/Hero";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { ShopMarquee } from "@/components/sections/home/ShopMarquee";
import { ShopsSection } from "@/components/sections/home/ShopsSection";
import { TryAsking } from "@/components/sections/home/TryAsking";
import { WhyAgora } from "@/components/sections/home/WhyAgora";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import { shopperFaqs } from "@/content/faqs";
import { t } from "@/i18n";

export const metadata: Metadata = {
  title: t.meta.home.title,
  description: t.meta.home.description,
};

/** Home (shoppers). Leads to one action: connect your assistant. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ShopMarquee />
      <WhyAgora />
      <HowItWorks />
      <Comparison />
      <ConnectAssistant />
      <ShopsSection />
      <TryAsking />
      <Section id="faq" labelledBy="faq-title" className="border-t border-line">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeader id="faq-title" eyebrow={t.home.faq.eyebrow} title={t.home.faq.title} />
          <Reveal>
            <FAQ items={shopperFaqs} />
          </Reveal>
        </div>
      </Section>
      <CtaBand
        title={t.home.final.title}
        lead={t.home.final.lead}
        primary={{ label: t.home.final.primary, href: "#connect" }}
        secondary={{ label: t.home.final.secondary, href: "/merchants/" }}
      />
    </>
  );
}
