import { Section } from "@/components/ui/Section";
import type { SectionProps } from "./types";

/** STUB — to be implemented. */
export function Skills({ dict }: SectionProps) {
  return (
    <Section id="skills">
      <h2>{dict.skills.title}</h2>
    </Section>
  );
}
