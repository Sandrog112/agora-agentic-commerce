"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { MERCHANT_CTA_HREF, NAV_LINKS } from "@/content/site";
import { t } from "@/i18n";
import { cn } from "@/lib/cn";
import { ThemeToggle } from "./ThemeToggle";

const norm = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

export function Header() {
  const pathname = norm(usePathname() || "/");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu after navigation.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const merchantContext = pathname.startsWith("/merchants") || pathname.startsWith("/pricing");
  const cta = merchantContext
    ? { href: MERCHANT_CTA_HREF, label: t.nav.ctaMerchant }
    : { href: "/#connect", label: t.nav.ctaShopper };

  const links = NAV_LINKS.map((l) => ({
    ...l,
    label: t.nav[l.id],
    current: !l.href.includes("#") && norm(l.href) === pathname,
  }));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center gap-6">
        <Link href="/" aria-label={t.nav.home} className="-m-1 rounded-md p-1 text-fg">
          <Logo className="h-[22px] w-auto" title="" />
        </Link>

        <nav aria-label={t.nav.label} className="hidden flex-1 md:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.id}>
                <Link
                  href={l.href}
                  aria-current={l.current ? "page" : undefined}
                  className={cn(
                    "rounded-[9px] px-3 py-2 text-[15px] transition-colors",
                    l.current ? "text-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1.5 md:ml-0">
          <ThemeToggle />
          <ButtonLink href={cta.href} size="sm" className="max-sm:hidden">
            {cta.label}
          </ButtonLink>
          <button
            ref={buttonRef}
            type="button"
            className="flex size-9 items-center justify-center rounded-[10px] text-fg hover:bg-surface-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden md:hidden"
          >
            <nav aria-label={t.nav.label} className="container-page pt-2 pb-6">
              <ul className="flex flex-col">
                {links.map((l) => (
                  <li key={l.id} className="border-b border-line">
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={l.current ? "page" : undefined}
                      className="flex py-3.5 text-base text-fg"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ButtonLink href={cta.href} size="lg" className="mt-5 w-full" onClick={() => setOpen(false)}>
                {cta.label}
              </ButtonLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
