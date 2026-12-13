import type { SkillGroup, SkillLabelKey } from "@/content/skills";

/** Copy for the "skills" section (docs/sdd/04-content.md). `en` must mirror `pt` exactly. */
export const pt = {
  eyebrow: "COMPETÊNCIAS",
  title: "Ferramentas com que entrego",
  groups: {
    mobile: "Mobile",
    backend: "Backend",
    ai: "IA e automação",
    frontend: "Frontend",
    cloud: "Cloud e DevOps",
    quality: "Qualidade",
    architecture: "Arquitetura",
  } satisfies Record<SkillGroup, string>,
  labels: {
    ollama: "Ollama (LLMs locais)",
    hexagonal: "Arquitetura hexagonal",
  } satisfies Record<SkillLabelKey, string>,
};

export const en: typeof pt = {
  eyebrow: "SKILLS",
  title: "The tools I ship with",
  groups: {
    mobile: "Mobile",
    backend: "Backend",
    ai: "AI & automation",
    frontend: "Frontend",
    cloud: "Cloud & DevOps",
    quality: "Quality",
    architecture: "Architecture",
  },
  labels: {
    ollama: "Ollama (local LLMs)",
    hexagonal: "Hexagonal architecture",
  },
};
