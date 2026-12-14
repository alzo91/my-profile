import { ArrowUpRight, Download, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { profile } from "@/content/profile";
import type { SectionProps } from "./types";

/** 09 · Contact: e-mail + copy, LinkedIn, resume. No phone, no form (R-12). */
export function Contact({ locale, dict }: SectionProps) {
  const d = dict.contact;
  const common = dict.common;
  return (
    <Section id="contact" labelledBy="contact-title">
      <SectionHeader
        index="09"
        eyebrow={d.eyebrow}
        title={d.title}
        titleId="contact-title"
        lead={d.line}
        align="center"
      />
      <Reveal
        index={1}
        className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap"
      >
        <div className="inline-flex max-w-full items-center rounded-(--radius-button) border border-accent/40 bg-surface pl-4">
          <a
            href={`mailto:${profile.email}`}
            aria-label={`${d.emailLabel} ${profile.email}`}
            className="inline-flex min-h-11 min-w-0 items-center gap-2 font-mono text-sm text-text transition-colors duration-150 hover:text-accent"
          >
            <Mail aria-hidden strokeWidth={1.5} className="size-4 shrink-0" />
            <span id="contact-email" className="truncate">
              {profile.email}
            </span>
          </a>
          <span aria-hidden className="mx-2 h-5 w-px bg-border" />
          <CopyButton
            text={profile.email}
            label={d.copy}
            copiedLabel={d.copied}
            fallbackTargetId="contact-email"
          />
        </div>
        <ButtonLink
          href={profile.linkedin}
          external
          variant="secondary"
          aria-label={`${common.linkedin} (${common.external.newTab})`}
        >
          {common.linkedin}
          <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4" />
        </ButtonLink>
        <ButtonLink
          href={profile.resumePath[locale]}
          download
          variant="secondary"
        >
          <Download aria-hidden strokeWidth={1.5} className="size-4" />
          {common.resume.download}
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
