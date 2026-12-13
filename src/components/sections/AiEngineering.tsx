import { Section } from "@/components/ui/Section";
import type { SectionProps } from "./types";

/** STUB — to be implemented. */
export function AiEngineering({ dict }: SectionProps) {
  return (
    <Section id="ai">
      <h2>{dict.ai.title}</h2>
    </Section>
  );
}
