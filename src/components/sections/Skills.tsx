import { Braces, Cloud, Database, Network, ScanLine } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { skillCategories } from "@/lib/data/skills";

const skillIcons = [Network, Database, Braces, ScanLine, Cloud];

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <div className="section-container">
        <h2 id="skills-heading" className="section-heading mb-8">What I do</h2>
        <div className="grid gap-4 md:grid-cols-6">
          {skillCategories.map(({ category, tasks, skills, core }, index) => {
            const Icon = skillIcons[index];

            return (
              <article
                key={category}
                className={`portfolio-skill flex min-w-0 flex-col rounded-xl p-5 sm:p-6 ${core ? "md:col-span-2" : "md:col-span-3"}`}
              >
                <div className="portfolio-skill-icon mb-5 grid size-11 place-items-center rounded-lg">
                  {Icon && <Icon size={21} strokeWidth={1.65} aria-hidden="true" />}
                </div>
                <h3 className="text-lg font-semibold leading-tight">{category}</h3>
                <p className="mt-3 mb-5 text-sm text-[var(--color-text-muted)]">{tasks}</p>
                <ul className="skill-tag-list mt-auto" aria-label={`${category} skills`}>
                  {skills.map((skill) => (
                    <li key={skill}><Badge variant="outline" className="rounded-md text-xs tracking-normal">{skill}</Badge></li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
