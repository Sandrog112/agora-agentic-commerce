import { ArrowRight } from "lucide-react";
import { AgentIcon } from "@/components/assistants/AgentTile";
import { AnimatedChat } from "@/components/chat/AnimatedChat";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { assistants } from "@/content/assistants";
import { t } from "@/i18n";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Backdrop: faint grid + a warm glow behind the product */}
      <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 -top-16" />
      <div
        aria-hidden
        className="pointer-events-none absolute top-24 right-[-10%] h-[520px] w-[720px] rounded-full opacity-80 blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
      />

      <div className="container-page relative grid items-center gap-14 pt-14 pb-20 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-16 lg:pt-24 lg:pb-28">
        <div className="max-w-xl">
          <Reveal>
            <Eyebrow>{t.home.hero.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h1
              id="hero-title"
              className="type-display mt-4 text-fg"
            >
              <span className="block">{t.home.hero.title}</span>
              <span className="block text-fg-muted">{t.home.hero.titleMuted}</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="type-lead-lg mt-5 max-w-[31rem] text-fg-muted">{t.home.hero.lead}</p>
          </Reveal>
          <Reveal delay={0.18} className="mt-7 flex flex-wrap gap-2.5">
            <ButtonLink href="#connect" size="lg">
              {t.home.hero.primary}
              <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
            <ButtonLink href="#how-it-works" size="lg" variant="secondary">
              {t.home.hero.secondary}
            </ButtonLink>
          </Reveal>
          <Reveal delay={0.26} className="mt-12">
            <p className="type-caption text-fg-subtle">{t.home.hero.worksWith}</p>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2.5">
              {assistants.map((a) => (
                <li key={a.id} className="type-body flex items-center gap-2 text-fg-muted">
                  <AgentIcon assistant={a} className="size-6 rounded-[7px] text-[10px]" />
                  {a.name}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15} y={28} className="relative">
          <h2 className="sr-only">{t.home.hero.demoLabel}</h2>
          <AnimatedChat />
        </Reveal>
      </div>
    </section>
  );
}
