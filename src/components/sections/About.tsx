"use client";
import { motion } from "framer-motion";
import { ProfileTerminal } from "@/components/sections/ProfileTerminal";
import { FadeInView } from "@/components/animations/FadeInView";
import { GlowEffect } from "@/components/ui/GlowEffect";

const stats = [
  { value: "1+", label: "Year at Infosys", suffix: "" },
  { value: "3", label: "Production Projects", suffix: "" },
  { value: "10+", label: "AI Technologies", suffix: "" },
  { value: "95", label: "Peak Model Accuracy", suffix: "%" },
];

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-36 overflow-hidden">
      <GlowEffect
        className="w-[500px] h-[500px] -bottom-20 right-0 z-0"
        color="secondary"
        intensity="low"
      />

      <div className="section-container">
        {/* Section header */}
        <FadeInView className="mb-16 text-center">
          <span className="section-label">01 / About</span>
          <h2 className="section-heading about-heading">Who I Am</h2>
        </FadeInView>

        {/* Two-column split: text + terminal */}
        <div className="about-content">
          {/* Left — text */}
          <FadeInView direction="left">
            <p className="about-body-text mb-6">
              I&apos;m an AI/ML engineer with a passion for building systems
              that think — not just compute. My work sits at the intersection
              of{" "}
              <span className="about-link-primary">
                large language models
              </span>
              ,{" "}
              <span className="about-link-secondary">
                agentic architectures
              </span>
              , and production backend engineering.
            </p>
            <p className="about-body-text mb-8">
              At Infosys, I design multi-agent orchestration pipelines using
              LangGraph and LangChain, build RAG systems that retrieve with
              precision, and ship FastAPI backends that power AI products at
              scale on AWS.
            </p>
            <div className="flex flex-wrap gap-4">
              {["SRM University '25", "Infosys — Specialist Programmer", "Hyderabad, India"].map((item) => (
                <span
                  key={item}
                  className="px-5 py-2.5 text-sm font-mono rounded-xl border border-white/15 text-[var(--color-text-muted)] bg-white/[0.04]"
                >
                  {item}
                </span>
              ))}
            </div>
          </FadeInView>

          {/* Right — Terminal */}
          <FadeInView direction="right" delay={0.15}>
            <ProfileTerminal />
          </FadeInView>
        </div>

        {/* Stats row */}
        <div className="about-stats-grid">
          {stats.map((stat, i) => (
            <FadeInView key={stat.label} delay={i * 0.1} direction="up">
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass rounded-2xl p-8 text-center group hover:border-[var(--color-primary)]/40 transition-colors duration-300"
              >
                <div className="about-stat-value gradient-text font-extrabold leading-none mb-2">
                  {stat.value}
                  <span className="text-[var(--color-secondary)]">{stat.suffix}</span>
                </div>
                <p className="text-sm text-[var(--color-text-muted)] font-medium leading-tight">
                  {stat.label}
                </p>
              </motion.div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
