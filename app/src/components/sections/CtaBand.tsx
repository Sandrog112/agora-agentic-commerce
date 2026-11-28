import { ArrowRight } from "lucide-react";
import { LogoMarkShapes } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** Closing call to action used at the bottom of every page. */
export function CtaBand({
  title,
  lead,
  primary,
  secondary,
}: {
  title: string;
  lead: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden border-t border-line">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_100%,black,transparent)]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
      />
      <div className="container-page relative flex flex-col items-center py-24 text-center sm:py-32">
        <Reveal>
          <svg viewBox="0 0 140 110" aria-hidden className="h-10 w-auto text-fg" fill="currentColor">
            <LogoMarkShapes twoTone />
          </svg>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 id="cta-title" className="type-display mt-8 max-w-[14em] text-fg">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="type-lead-lg mt-4 text-fg-muted">{lead}</p>
        </Reveal>
        <Reveal delay={0.15} className="mt-8 flex flex-wrap justify-center gap-2.5">
          <ButtonLink href={primary.href} size="lg">
            {primary.label}
            <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
          {secondary && (
            <ButtonLink href={secondary.href} size="lg" variant="ghost">
              {secondary.label}
            </ButtonLink>
          )}
        </Reveal>
      </div>
    </section>
  );
}
