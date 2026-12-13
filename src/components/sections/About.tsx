import { Section } from "@/components/ui/Section";
import type { SectionProps } from "./types";

/** STUB — to be implemented. */
export function About({ dict }: SectionProps) {
  return (
    <Section id="about">
      <h2>{dict.about.title}</h2>
    </Section>
  );
}
