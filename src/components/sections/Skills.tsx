import { Chip, type ChipTone } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  featuredSkillGroups,
  skillGroups,
  skillsByGroup,
  type Skill,
  type SkillGroup,
} from "@/content/skills";
import { cn } from "@/utils/cn";
import type { SectionProps } from "./types";

const chipTone: Record<SkillGroup, ChipTone> = {
  mobile: "mobile",
  backend: "backend",
  ai: "ai",
  frontend: "neutral",
  cloud: "backend",
  quality: "neutral",
  architecture: "neutral",
};

/** Stronger border + tinted header for the three "proof" groups (R-09 AC3). */
const featuredClass: Partial<
  Record<SkillGroup, { card: string; header: string }>
> = {
  mobile: { card: "border-accent/40", header: "bg-accent/8 text-accent" },
  backend: { card: "border-cloud/40", header: "bg-cloud/8 text-cloud" },
  ai: { card: "border-ai/40", header: "bg-ai/8 text-ai" },
};

export function skillLabel(
  skill: Skill,
  labels: SectionProps["dict"]["skills"]["labels"],
): string {
  return "labelKey" in skill ? labels[skill.labelKey] : skill.label;
}

/** 06 · Skills: chips by group, no ratings (R-09). */
export function Skills({ dict }: SectionProps) {
  const d = dict.skills;
  return (
    <Section id="skills" labelledBy="skills-title">
      <SectionHeader
        index="06"
        eyebrow={d.eyebrow}
        title={d.title}
        titleId="skills-title"
      />
      <ul className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const featured = featuredSkillGroups.includes(group)
            ? featuredClass[group]
            : undefined;
          return (
            <Reveal
              as="li"
              key={group}
              index={i}
              className={cn(
                "overflow-hidden rounded-(--radius-card) border bg-surface shadow-(--shadow-card)",
                featured ? featured.card : "border-border",
              )}
            >
              <h3
                className={cn(
                  "px-5 pt-4 pb-3 eyebrow",
                  featured ? cn(featured.header, "mb-3") : "text-muted",
                )}
              >
                {d.groups[group]}
              </h3>
              <ul className="flex flex-wrap gap-2 px-5 pt-1 pb-5">
                {skillsByGroup(group).map((skill) => {
                  const label = skillLabel(skill, d.labels);
                  return (
                    <li key={label}>
                      <Chip tone={chipTone[group]}>{label}</Chip>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
