import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { ProfileTerminal } from "@/components/sections/ProfileTerminal";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";

export function Hero() {
  return (
    <section id="hero" className="portfolio-hero relative isolate overflow-hidden">
      <div className="section-container grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
        <div className="min-w-0">
          <p className="flex items-center gap-3 font-mono text-sm text-[var(--color-primary)]">
            <span aria-hidden="true" className="h-px w-7 bg-current" />
            {SITE_CONFIG.title}
          </p>
          <h1 className="portfolio-name mt-4">{SITE_CONFIG.name}</h1>
          <p className="mt-5 max-w-md text-xl font-medium leading-snug sm:text-2xl">
            I build AI workflows and the backend services that run them.
          </p>
          <p className="mt-4 max-w-lg text-[var(--color-text-muted)]">{SITE_CONFIG.bio}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="#skills" size="sm" className="min-h-12 rounded-lg">
              What I do <ArrowDownRight size={18} aria-hidden="true" />
            </Button>
            <Button href={SITE_CONFIG.resumeUrl} variant="ghost" size="sm" external className="min-h-12 rounded-lg">
              View r&eacute;sum&eacute; <ArrowUpRight size={18} aria-hidden="true" />
            </Button>
          </div>
          <p className="mt-7 flex items-center gap-2 font-mono text-xs text-[var(--color-text-muted)]">
            <MapPin size={14} aria-hidden="true" /> {SITE_CONFIG.location}
          </p>
        </div>
        <ProfileTerminal />
      </div>
    </section>
  );
}
