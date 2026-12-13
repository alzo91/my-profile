import { Section } from "@/components/ui/Section";
import type { SectionProps } from "./types";

/** STUB — to be implemented. */
export function Experience({ dict }: SectionProps) {
  return (
    <Section id="experience">
      <h2>{dict.experience.title}</h2>
    </Section>
  );
}
