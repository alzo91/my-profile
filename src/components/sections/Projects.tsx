import { Section } from "@/components/ui/Section";
import type { SectionProps } from "./types";

/** STUB — to be implemented. */
export function Projects({ dict }: SectionProps) {
  return (
    <Section id="projects">
      <h2>{dict.projects.title}</h2>
    </Section>
  );
}
