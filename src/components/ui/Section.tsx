import type { ReactNode } from "react";
import type { SectionId } from "@/content/profile";
import { cn } from "@/utils/cn";
import { Container } from "./Container";

type SectionProps = {
  id: SectionId;
  children: ReactNode;
  className?: string;
  /** Accessible name; pass the id of the section's h2. */
  labelledBy?: string;
};

/** Section wrapper: anchor id, vertical rhythm (64px mobile / 96px desktop), container. */
export function Section({ id, children, className, labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative py-16 lg:py-24", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
