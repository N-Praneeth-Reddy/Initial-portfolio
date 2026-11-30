"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, X, ArrowUpRight } from "lucide-react";
import { FadeInView } from "@/components/animations/FadeInView";
import { Badge } from "@/components/ui/Badge";
import { GlowEffect } from "@/components/ui/GlowEffect";
import { projects } from "@/lib/data/projects";
import type { Project } from "@/types";

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (p: Project) => void;
}) {
  return (
    <FadeInView delay={index * 0.12} direction="up">
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="glass project-card rounded-2xl overflow-hidden group h-full flex flex-col"
      >
        {/* Gradient accent strip */}
        <div
          className={`h-2 w-full ${
            index === 0
              ? "project-strip-0"
              : index === 1
              ? "project-strip-1"
              : "project-strip-2"
          }`}
        />
        {/* Content */}
        <div className="project-card-body">
          <h3 className="font-bold text-[var(--color-text)] text-xl mb-4 group-hover:text-[var(--color-primary)] transition-colors duration-200 leading-snug">
            {project.title}
          </h3>
          <p className="project-description text-[var(--color-text-muted)] text-base mb-6 flex-1">
            {project.description}
          </p>

          {/* Impact metric */}
          <div className="project-impact mb-6 rounded-xl bg-[var(--color-primary)]/8 border border-[var(--color-primary)]/20 text-sm text-[var(--color-primary)] font-mono">
            ⚡ {project.impact}
          </div>

          {/* Tags */}
          <div className="project-tag-list mb-6">
            {project.tags.slice(0, 4).map((tag) => (
              <Badge key={tag} variant="default" className="text-xs">
                {tag}
              </Badge>
            ))}
            {project.tags.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{project.tags.length - 4}
              </Badge>
            )}
          </div>

          {/* Links */}
          <div className="project-card-links flex flex-wrap items-center gap-4 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={() => onOpen(project)}
              aria-label={`View details for ${project.title}`}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--color-text)] hover:text-[var(--color-secondary)]"
            >
              View details <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
              >
                <Github size={13} /> GitHub
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] transition-colors"
              >
                <ExternalLink size={13} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </FadeInView>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%_-_2rem)] max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[var(--color-surface)] text-[var(--color-text)] backdrop:bg-black/75"
    >
      <div>
        <div className={`h-16 bg-gradient-to-br ${project.gradient} relative`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>
        <div className="p-5 sm:p-8">
          <h3 id="project-dialog-title" className="text-2xl font-bold text-[var(--color-text)] mb-3">
            {project.title}
          </h3>
          <p className="text-[var(--color-text-muted)] leading-relaxed mb-5">
            {project.longDescription}
          </p>
          <div className="mb-5 px-4 py-3 rounded-xl bg-[var(--color-primary)]/8 border border-[var(--color-primary)]/15 text-sm text-[var(--color-primary)] font-mono">
            ⚡ Impact: {project.impact}
          </div>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="primary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
          <div className="flex gap-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--color-primary)] text-white text-sm font-medium hover:shadow-[0_0_20px_var(--color-primary-glow)] transition-all"
              >
                <Github size={15} /> View on GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-24 md:py-36 overflow-hidden">
      <GlowEffect
        className="w-[600px] h-[600px] -top-20 left-1/2 -translate-x-1/2 z-0"
        color="primary"
        intensity="low"
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <FadeInView className="mb-16 text-center">
          <h2 className="section-heading">
            Other Projects
          </h2>
          <p className="text-[var(--color-text-muted)] mt-4 max-w-xl mx-auto">
            Applied machine learning in customer analytics and computer vision.
          </p>
        </FadeInView>

        {/* Cards */}
        <div className="project-card-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onOpen={setSelected} />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
