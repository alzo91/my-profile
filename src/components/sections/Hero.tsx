import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { HeroIllustration } from "@/components/illustrations/HeroIllustration";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { profile } from "@/content/profile";
import type { SectionProps } from "./types";

/**
 * Hero (R-04, 02-design.md §3.2). Shown immediately (no scroll reveal, it holds the
 * LCP text); only the illustration has its intro fade.
 */
export function Hero({ locale, dict }: SectionProps) {
  const { hero, common } = dict;

  return (
    <Section
      id="hero"
      labelledBy="hero-title"
      className="flex min-h-[calc(88vh-4rem)] items-center pt-10 lg:min-h-[88vh] lg:pt-16"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="mb-4 eyebrow text-accent">{hero.eyebrow}</p>
          <h1
            id="hero-title"
            className="text-[40px] font-bold tracking-tight text-text sm:text-5xl lg:text-[64px] lg:leading-[1.05]"
          >
            {profile.name}
          </h1>
          <p className="mt-4 font-display text-xl font-semibold text-accent lg:text-2xl">
            {hero.title}
          </p>
          <p className="mt-4 max-w-(--container-prose) text-muted">
            {hero.pitch}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="#contact">{common.nav.cta}</ButtonLink>
            <ButtonLink
              href={profile.linkedin}
              external
              variant="secondary"
              aria-label={`${common.linkedin} (${common.external.newTab})`}
            >
              {common.linkedin}
              <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink
              href={profile.resumePath[locale]}
              download
              variant="ghost"
            >
              <Download aria-hidden className="size-4" strokeWidth={1.5} />
              {common.resume.download}
            </ButtonLink>
          </div>

          <p className="mt-6 flex items-center gap-2 font-mono text-xs text-muted">
            <MapPin
              aria-hidden
              className="size-4 shrink-0 text-accent"
              strokeWidth={1.5}
            />
            {hero.meta}
          </p>
        </div>

        <HeroIllustration className="lg:col-span-7" />
      </div>
    </Section>
  );
}
