import { Check, Minus } from "lucide-react";
import type { Assistant, SupportLevel } from "@/content/types";
import { t } from "@/i18n";
import { cn } from "@/lib/cn";
import { PlaceholderBadge } from "@/components/ui/Badge";

function Cell({ level, noLabel }: { level: SupportLevel; noLabel: string }) {
  if (level === "yes") {
    return (
      <span className="inline-flex items-center gap-1.5 text-fg">
        <span className="flex size-4 items-center justify-center rounded-full bg-accent-soft">
          <Check aria-hidden className="size-3 text-accent" strokeWidth={3} />
        </span>
        {t.home.connect.supportYes}
      </span>
    );
  }
  return (
    <span className={cn("inline-flex items-center gap-1.5", level === "no" ? "text-fg-muted" : "text-fg-subtle")}>
      <span className="flex size-4 items-center justify-center rounded-full bg-surface-3">
        <Minus aria-hidden className="size-3" strokeWidth={3} />
      </span>
      {level === "no" ? noLabel : t.home.connect.supportUnconfirmed}
    </span>
  );
}

/** Small "what works where" table, generated from content/assistants.ts. */
export function SupportTable({ assistants }: { assistants: Assistant[] }) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-line bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <h3 className="type-title text-fg">{t.home.connect.supportTitle}</h3>
        <PlaceholderBadge />
      </div>
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-[13px]">
          <caption className="sr-only">{t.home.connect.supportCaption}</caption>
          <thead>
            <tr className="type-caption text-fg-subtle">
              <th scope="col" className="px-4 py-2.5 font-normal sm:px-5">
                {t.home.connect.supportAssistant}
              </th>
              <th scope="col" className="px-4 py-2.5 font-normal">
                {t.home.connect.supportWorks}
              </th>
              <th scope="col" className="px-4 py-2.5 font-normal">
                {t.home.connect.supportCards}
              </th>
            </tr>
          </thead>
          <tbody>
            {assistants.map((a) => (
              <tr key={a.id} className="border-t border-line">
                <th scope="row" className="px-4 py-2.5 font-normal text-fg sm:px-5">
                  {a.name}
                </th>
                <td className="px-4 py-2.5">
                  {a.status === "coming-soon" ? (
                    <span className="text-fg-subtle">{t.home.connect.comingSoon}</span>
                  ) : (
                    <Cell level={a.support.works} noLabel={t.common.no} />
                  )}
                </td>
                <td className="px-4 py-2.5">
                  <Cell level={a.support.productCards} noLabel={t.home.connect.supportNo} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-line px-4 py-3 text-[12px] text-fg-subtle sm:px-5">{t.home.connect.supportNote}</p>
    </div>
  );
}
