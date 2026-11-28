import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { PlaceholderBadge } from "@/components/ui/Badge";
import type { PricingTier } from "@/content/types";
import { t } from "@/i18n";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";

export function PricingCard({ tier, billing }: { tier: PricingTier; billing: "monthly" | "yearly" }) {
  const amount = tier.price[billing];
  const highlighted = !!tier.highlighted;

  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-[22px] border p-6 sm:p-7",
        highlighted ? "border-accent-line bg-surface shadow-[0_0_0_4px_var(--accent-soft)]" : "border-line bg-surface/60",
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="type-title text-fg">{tier.name}</h3>
        {highlighted && (
          <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-medium text-on-accent">{t.pricing.popular}</span>
        )}
        {tier.placeholder && <PlaceholderBadge className="ml-auto" />}
      </div>
      <p className="type-body mt-1.5 min-h-10 text-fg-muted">{tier.blurb}</p>

      <div className="mt-6 flex h-12 items-baseline gap-1.5">
        {amount === null ? (
          <span className="type-figure text-[2.75rem] leading-none text-fg">{t.pricing.custom}</span>
        ) : (
          <>
            <span className="type-figure text-[2.75rem] leading-none text-fg">
              {formatPrice(amount, tier.currency, { whole: true })}
            </span>
            <span className="text-sm text-fg-muted">{t.pricing.perMonth}</span>
          </>
        )}
      </div>
      <p className="mt-1 h-5 text-[12px] text-fg-subtle">
        {amount === null ? t.pricing.customSub : billing === "yearly" ? t.pricing.billedYearly : t.pricing.billedMonthly}
      </p>

      <ButtonLink href={tier.cta.href} variant={highlighted ? "primary" : "secondary"} size="lg" className="mt-6 w-full">
        {tier.cta.label}
      </ButtonLink>

      <ul className="mt-7 flex flex-col gap-3 border-t border-line pt-6">
        {tier.features.map((f) => (
          <li key={f} className="type-body flex items-start gap-2.5 text-fg-muted">
            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
            {f}
          </li>
        ))}
      </ul>
    </article>
  );
}
