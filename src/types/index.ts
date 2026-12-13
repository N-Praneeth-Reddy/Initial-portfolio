export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  github?: string;
  demo?: string;
  impact: string;
  featured: boolean;
  gradient: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  logo?: string;
  current?: boolean;
}

export interface SkillCategory {
  category: string;
  core?: boolean;
  tasks: string;
  skills: string[];
}

export interface NavLink {
  label: string;
  href: string;
}
