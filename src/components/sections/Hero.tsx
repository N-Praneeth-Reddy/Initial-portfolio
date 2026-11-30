"use client";

import dynamic from "next/dynamic";
import { ArrowDownRight, Download } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ProfileTerminal } from "@/components/sections/ProfileTerminal";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";

const NeuralBackground = dynamic(
  () => import("@/components/three/NeuralBackground").then((module) => module.NeuralBackground),
  { ssr: false }
);

export function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="hero" className="relative isolate overflow-hidden px-5 pt-32 pb-16 sm:px-8 sm:pt-36 sm:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#252549,transparent_65%)]">
        {!reducedMotion && <div className="absolute inset-0 opacity-20"><NeuralBackground /></div>}
        <div className="hero-fade-bottom absolute inset-x-0 bottom-0 h-32" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-9 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-12">
        <div className="flex max-w-4xl flex-col items-start gap-5">
          <p className="font-mono text-sm font-medium text-cyan-200">
            {SITE_CONFIG.name} <span aria-hidden="true">·</span> {SITE_CONFIG.title}
          </p>
          <h1 className="text-balance text-[clamp(2.4rem,4.6vw,4rem)] font-bold leading-[1.06] tracking-[-0.055em]">
            I build AI workflows and the backend services that run them.
          </h1>
          <p className="max-w-xl text-base text-[var(--color-text-muted)] sm:text-lg">{SITE_CONFIG.bio}</p>
          <p className="text-sm text-[var(--color-text-muted)]">
            Specialist Programmer at Infosys <span aria-hidden="true">·</span> {SITE_CONFIG.location}
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Button href="#skills" size="sm">
              What I do <ArrowDownRight size={18} aria-hidden="true" />
            </Button>
            <Button href={SITE_CONFIG.resumeUrl || "#experience"} variant="ghost" size="sm" external={Boolean(SITE_CONFIG.resumeUrl)}>
              {SITE_CONFIG.resumeUrl && <Download size={18} aria-hidden="true" />}
              {SITE_CONFIG.resumeUrl ? "View résumé" : "View experience"}
            </Button>
          </div>
        </div>
        <ProfileTerminal />
      </div>
    </section>
  );
}
