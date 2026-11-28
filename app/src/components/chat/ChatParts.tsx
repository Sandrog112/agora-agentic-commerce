import { CircleX, Globe, LoaderCircle } from "lucide-react";
import type { ReactNode } from "react";
import { LogoMarkShapes } from "@/components/brand/Logo";
import { ProductCard } from "@/components/product/ProductCard";
import { getProducts } from "@/content/shops";
import { t } from "@/i18n";
import { cn } from "@/lib/cn";

/** Window chrome shared by every chat mock-up. */
export function ChatFrame({
  title,
  subtitle,
  badge,
  tone = "neutral",
  children,
  footer,
  className,
  bodyClassName,
}: {
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  tone?: "neutral" | "muted" | "accent";
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-[20px] border bg-surface shadow-card",
        tone === "accent" ? "border-accent-line" : "border-line",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-line bg-surface-2/60 px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-fg-subtle/30" />
          <span className="size-2.5 rounded-full bg-fg-subtle/30" />
          <span className="size-2.5 rounded-full bg-fg-subtle/30" />
        </span>
        <div className="min-w-0 flex-1">
          <p className={cn("truncate text-[13px] font-normal", tone === "muted" ? "text-fg-muted" : "text-fg")}>{title}</p>
          {subtitle && <p className="truncate text-[11px] text-fg-subtle">{subtitle}</p>}
        </div>
        {badge}
      </div>
      <div className={cn("flex-1", bodyClassName)}>{children}</div>
      {footer}
    </div>
  );
}

export function UserBubble({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-end">
      <p className="max-w-[85%] rounded-[16px] rounded-br-[6px] bg-surface-3 px-3.5 py-2.5 text-[13px] leading-relaxed text-fg">
        <span className="sr-only">{t.chat.you}: </span>
        {children}
      </p>
    </div>
  );
}

export function AgoraGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 110" aria-hidden className={cn("h-2.5 w-auto text-fg", className)} fill="currentColor">
      <LogoMarkShapes twoTone />
    </svg>
  );
}

export function ToolRow({
  label,
  detail,
  state = "done",
  source,
}: {
  label: string;
  detail?: string;
  state?: "done" | "failed" | "running";
  source: "web" | "agora";
}) {
  return (
    <div
      className={cn(
        "flex w-fit max-w-full items-center gap-2 rounded-full border px-3 py-1.5 text-[12px]",
        state === "failed" ? "border-dashed border-line-strong" : "border-line bg-surface-2/50",
      )}
    >
      <span aria-hidden className="flex size-4 shrink-0 items-center justify-center">
        {state === "running" ? (
          <LoaderCircle className="size-3.5 animate-spin text-fg-muted motion-reduce:animate-none" />
        ) : state === "failed" ? (
          <CircleX className="size-3.5 text-fg-subtle" />
        ) : source === "agora" ? (
          <AgoraGlyph />
        ) : (
          <Globe className="size-3.5 text-fg-muted" />
        )}
      </span>
      <span className={cn("font-normal", state === "running" ? "text-shimmer" : "text-fg")}>{label}</span>
      {detail && (
        <span className={cn("truncate", state === "failed" ? "text-fg-subtle line-through decoration-fg-subtle/50" : "text-fg-subtle")}>
          {detail}
        </span>
      )}
      {state === "failed" && <span className="sr-only">({t.chat.toolFailed})</span>}
    </div>
  );
}

export function AssistantText({ children, hedge }: { children: ReactNode; hedge?: boolean }) {
  return (
    <p
      className={cn(
        "text-[13px] leading-relaxed",
        hedge ? "border-l-2 border-dashed border-line-strong pl-3 text-fg-muted" : "text-fg",
      )}
    >
      <span className="sr-only">{t.chat.assistant}: </span>
      {children}
    </p>
  );
}

export function ProductRow({ productIds, columns = 2 }: { productIds: string[]; columns?: 2 | 3 }) {
  const items = getProducts(productIds);
  return (
    <ul className={cn("grid gap-2.5", columns === 3 ? "grid-cols-3" : "grid-cols-2")}>
      {items.map((p) => (
        <li key={p.id} className="min-w-0">
          <ProductCard product={p} size="sm" />
        </li>
      ))}
    </ul>
  );
}
