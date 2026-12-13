import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { certifications } from "@/content/certifications";
import type { SectionProps } from "./types";

/** 08 · Certifications: compact grid of links, issuer as text (R-11). */
export function Certifications({ dict }: SectionProps) {
  const d = dict.certifications;
  const newTab = dict.common.external.newTab;
  return (
    <Section id="certifications" labelledBy="certifications-title">
      <SectionHeader
        index="08"
        eyebrow={d.eyebrow}
        title={d.title}
        titleId="certifications-title"
      />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => {
          const meta = `${cert.issuer} · ${cert.year}`;
          return (
            <Reveal as="li" key={cert.url} index={i} className="flex">
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-1 items-start justify-between gap-3 rounded-(--radius-card) border border-border bg-surface p-4 shadow-(--shadow-card) transition-colors duration-150 hover:border-accent/40"
              >
                <span>
                  <span className="block font-medium text-text transition-colors duration-150 group-hover:text-accent">
                    {cert.title}
                  </span>
                  <span className="mt-1 block font-mono text-xs text-muted">
                    {meta}
                  </span>
                  {/* Name comes from the visible text (WCAG 2.5.3), plus the new-tab hint. */}
                  <span className="sr-only"> ({newTab})</span>
                </span>
                <ArrowUpRight
                  aria-hidden
                  strokeWidth={1.5}
                  className="mt-0.5 size-4 shrink-0 text-accent opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
              </a>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
