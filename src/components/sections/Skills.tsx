import { Badge } from "@/components/ui/Badge";
import { skillCategories } from "@/lib/data/skills";
import type { SkillCategory } from "@/types";

function SkillCard({ category, tasks, skills }: SkillCategory) {
  return (
    <article className="glass flex flex-col rounded-2xl p-5 sm:p-7">
      <h3 className="text-lg font-semibold">{category}</h3>
      <p className="mt-3 mb-5 text-sm text-[var(--color-text-muted)]">{tasks}</p>
      <ul className="skill-tag-list mt-auto" aria-label={`${category} skills`}>
        {skills.map((skill) => (
          <li key={skill}><Badge variant="default" className="text-xs">{skill}</Badge></li>
        ))}
      </ul>
    </article>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <div className="section-container">
        <h2 id="skills-heading" className="section-heading mb-8">What I do</h2>
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
          {skillCategories.filter(({ core }) => core).map((area) => (
            <SkillCard key={area.category} {...area} />
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-6 lg:gap-6">
          {skillCategories.filter(({ core }) => !core).map((area) => (
            <SkillCard key={area.category} {...area} />
          ))}
        </div>
      </div>
    </section>
  );
}
