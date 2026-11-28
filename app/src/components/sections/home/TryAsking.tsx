import { ArrowUpRight } from "lucide-react";
import { CopyButton } from "@/components/ui/CopyButton";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import { examplePrompts } from "@/content/prompts";
import { OPEN_IN_LINKS } from "@/content/site";
import { fmt, t } from "@/i18n";

const openUrl = (template: string, prompt: string) => template.replace("{prompt}", encodeURIComponent(prompt));

export function TryAsking() {
  return (
    <Section id="try" labelledBy="try-title" className="border-t border-line">
      <SectionHeader id="try-title" eyebrow={t.home.try.eyebrow} title={t.home.try.title} lead={t.home.try.lead} />
      <ul className="mt-10 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {examplePrompts.map((p, i) => (
          <Reveal as="li" key={p.id} delay={(i % 3) * 0.06} className="flex flex-col rounded-[18px] border border-line bg-surface p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="type-caption text-fg-subtle">{p.category}</p>
              <CopyButton value={p.text} label={p.category} text={t.common.copy} variant="ghost" className="-mr-2" />
            </div>
            <blockquote className="type-title mt-2 flex-1 text-fg">“{p.text}”</blockquote>
            <div className="mt-5 flex flex-wrap items-center gap-x-1 gap-y-1 border-t border-line pt-3">
              {OPEN_IN_LINKS.map((l) => (
                <a
                  key={l.id}
                  href={openUrl(l.template, p.text)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-ml-1 inline-flex h-8 items-center gap-1 rounded-[9px] px-2 text-[13px] font-normal text-fg-muted transition-colors first:ml-[-0.5rem] hover:bg-surface-2 hover:text-fg"
                >
                  {fmt(t.home.try.openIn, { name: l.label })}
                  <ArrowUpRight aria-hidden className="size-3.5" />
                  <span className="sr-only">{t.common.openInNewTab}</span>
                </a>
              ))}
            </div>
          </Reveal>
        ))}
      </ul>
      <Reveal>
        <p className="mt-5 text-[13px] text-fg-subtle">{t.home.try.tip}</p>
      </Reveal>
    </Section>
  );
}
