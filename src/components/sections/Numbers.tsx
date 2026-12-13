import { Section } from "@/components/ui/Section";
import type { SectionProps } from "./types";

/** STUB — to be implemented. */
export function Numbers({ dict }: SectionProps) {
  return (
    <Section id="numbers">
      <h2>{dict.numbers.title}</h2>
    </Section>
  );
}
