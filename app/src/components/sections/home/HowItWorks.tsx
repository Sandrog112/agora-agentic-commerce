import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import { t } from "@/i18n";
import { AskVisual, BuyVisual, SearchVisual } from "./HowItWorksVisuals";

const visuals = [AskVisual, SearchVisual, BuyVisual];

export function HowItWorks() {
  return (
    <Section id="how-it-works" labelledBy="how-title">
      <SectionHeader id="how-title" eyebrow={t.home.how.eyebrow} title={t.home.how.title} lead={t.home.how.lead} />
      <ol className="mt-10 grid gap-2.5 md:grid-cols-3">
        {t.home.how.steps.map((step, i) => {
          const Visual = visuals[i];
          return (
            <Reveal as="li" key={step.title} delay={i * 0.1} className="flex flex-col rounded-[22px] border border-line bg-surface p-3">
              <Visual />
              <div className="px-2.5 pt-5 pb-3">
                <p className="type-caption text-accent-text tabular-nums">0{i + 1}</p>
                <h3 className="type-title mt-2 text-fg">{step.title}</h3>
                <p className="type-body mt-1.5 text-fg-muted">{step.body}</p>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
