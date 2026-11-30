"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";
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
      className="fixed inset-x-0 top-0 z-[900] border-b border-white/10 bg-[#080b14]/90 backdrop-blur-lg"
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileOpen) {
          setMobileOpen(false);
          menuToggle.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center gap-6 px-5 sm:px-8">
        <a href="#hero" className="flex shrink-0 items-center gap-3 font-semibold" onClick={() => setMobileOpen(false)}>
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-lg border border-white/15 bg-white/5 font-mono text-xs text-[var(--color-secondary)]">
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
        {SITE_CONFIG.resumeUrl && (
          <div className="hidden lg:block">
            <Button size="sm" variant="ghost" href={SITE_CONFIG.resumeUrl} external>
              <Download size={16} aria-hidden="true" /> Resume
            </Button>
          </div>
        )}
        <button
          ref={menuToggle}
          type="button"
          className="ml-auto grid size-11 place-items-center rounded-lg border border-white/10 lg:hidden"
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
        {SITE_CONFIG.resumeUrl && (
          <a href={SITE_CONFIG.resumeUrl} target="_blank" rel="noopener noreferrer" className="block rounded-lg py-2.5 hover:text-[var(--color-secondary)]">
            Resume
          </a>
        )}
      </nav>
    </header>
  );
}
