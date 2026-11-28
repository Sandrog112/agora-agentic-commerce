import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export function Section({
  id,
  children,
  className,
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative py-24 sm:py-32 lg:py-40", className)}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-2 text-accent-text", className)}>
      <span aria-hidden className="flex gap-[3px]">
        <span className="h-[5px] w-[9px] rounded-full bg-accent" />
      </span>
      {children}
    </p>
  );
}

/** Eyebrow + title + lead, the standard opening of every section. */
export function SectionHeader({
  id,
  eyebrow,
  title,
  lead,
  align = "left",
  className,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow className={cn("mb-3", align === "center" && "justify-center")}>{eyebrow}</Eyebrow>}
      <h2 id={id} className={cn("type-heading max-w-[17em] text-fg", align === "center" && "mx-auto")}>
        {title}
      </h2>
      {lead && <p className={cn("type-lead mt-4 max-w-[34rem] text-fg-muted", align === "center" && "mx-auto")}>{lead}</p>}
      {children}
    </Reveal>
  );
}
