import { Section } from "@/components/ui/Section";
import type { SectionProps } from "./types";

/** STUB — to be implemented. */
export function Contact({ dict }: SectionProps) {
  return (
    <Section id="contact">
      <h2>{dict.contact.title}</h2>
    </Section>
  );
}
