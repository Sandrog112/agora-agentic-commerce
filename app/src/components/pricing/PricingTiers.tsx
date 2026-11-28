"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { pricingTiers } from "@/content/pricing";
import { t } from "@/i18n";
import { cn } from "@/lib/cn";
import { PricingCard } from "./PricingCard";

export function PricingTiers() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const b = t.pricing.billing;

  return (
    <div>
      <h2 className="sr-only">{t.pricing.plansTitle}</h2>
      <Reveal className="flex justify-center">
        <fieldset className="inline-flex items-center gap-1 rounded-[14px] border border-line bg-surface p-1">
          <legend className="sr-only">{b.label}</legend>
          {(["monthly", "yearly"] as const).map((k) => (
            <label
              key={k}
              className={cn(
                "flex h-9 cursor-pointer items-center gap-2 rounded-[10px] px-4 text-sm font-normal transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring",
                billing === k ? "bg-btn text-on-btn" : "text-fg-muted hover:text-fg",
              )}
            >
              <input
                type="radio"
                name="billing"
                value={k}
                checked={billing === k}
                onChange={() => setBilling(k)}
                className="sr-only"
              />
              {b[k]}
              {k === "yearly" && (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-px text-[10px] font-normal",
                    billing === k ? "bg-accent text-on-accent" : "bg-accent-soft text-accent-text",
                  )}
                >
                  {b.save}
                </span>
              )}
            </label>
          ))}
        </fieldset>
      </Reveal>

      <ul className="mt-10 grid gap-2.5 lg:grid-cols-3">
        {pricingTiers.map((tier, i) => (
          <Reveal as="li" key={tier.id} delay={i * 0.08}>
            <PricingCard tier={tier} billing={billing} />
          </Reveal>
        ))}
      </ul>
      {pricingTiers.some((p) => p.placeholder) && (
        <p className="mt-5 text-center text-[12px] text-fg-subtle">{t.pricing.placeholderNote}</p>
      )}
    </div>
  );
}
