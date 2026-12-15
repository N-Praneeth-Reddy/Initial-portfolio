"use client";

import { useEffect, useRef, useState } from "react";
import { Linkedin, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-[900] border-b border-white/10 bg-[var(--color-background)]/92 backdrop-blur-lg"
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileOpen) {
          setMobileOpen(false);
          menuToggle.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex min-h-[4.5rem] max-w-[1200px] items-center gap-2 px-5 sm:gap-6 sm:px-8">
        <a href="#hero" className="flex shrink-0 items-center gap-3 font-semibold" onClick={() => setMobileOpen(false)}>
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-lg border border-[var(--color-primary)]/35 bg-[var(--color-primary)]/10 font-mono text-xs text-[var(--color-primary)]">
            {SITE_CONFIG.initials}
          </span>
          {SITE_CONFIG.name}
        </a>
        <nav aria-label="Primary" className="ml-auto hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="py-3 text-sm text-[var(--color-text-muted)] hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Button size="sm" variant="ghost" href={SITE_CONFIG.resumeUrl} external>
            Résumé
          </Button>
        </div>
        <a
          href={SITE_CONFIG.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-2 text-sm text-[var(--color-text-muted)] hover:text-white lg:ml-0"
        >
          <Linkedin size={19} aria-hidden="true" />
          <span className="sr-only lg:not-sr-only">LinkedIn</span>
        </a>
        <button
          ref={menuToggle}
          type="button"
          className="grid size-11 shrink-0 place-items-center rounded-lg border border-white/10 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Mobile"
        hidden={!mobileOpen}
        className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 px-5 py-3 sm:px-8 lg:hidden"
      >
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="block rounded-lg py-2.5 hover:text-[var(--color-secondary)]">
            {link.label}
          </a>
        ))}
        <a href={SITE_CONFIG.resumeUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)} className="block rounded-lg py-2.5 hover:text-[var(--color-secondary)]">
          Résumé
        </a>
      </nav>
    </header>
  );
}
