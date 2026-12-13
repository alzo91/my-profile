import { Section } from "@/components/ui/Section";
import type { SectionProps } from "./types";

/** STUB — to be implemented. */
export function Certifications({ dict }: SectionProps) {
  return (
    <Section id="certifications">
      <h2>{dict.certifications.title}</h2>
    </Section>
  );
}
