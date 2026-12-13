import { Section } from "@/components/ui/Section";
import type { SectionProps } from "./types";

/** STUB — to be implemented. */
export function Hero({ dict }: SectionProps) {
  return (
    <Section id="hero">
      <h2>{dict.hero.title}</h2>
    </Section>
  );
}
