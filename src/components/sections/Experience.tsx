import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  experience,
  type Era,
  type ExperienceEntry,
} from "@/content/experience";
import { cn } from "@/utils/cn";
import { formatMonth, type Locale } from "@/utils/i18n";
import { ExperienceEarlyCareer } from "./ExperienceEarlyCareer";
import type { SectionProps } from "./types";

type Dict = SectionProps["dict"]["experience"];

function EraMarker({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 py-4 lg:pl-20">
      <span aria-hidden className="dashed-x w-6 shrink-0" />
      <p className="eyebrow text-muted">{label}</p>
      <span aria-hidden className="dashed-x min-w-6 flex-1" />
    </div>
  );
}

function TimelineEntry({
  entry,
  locale,
  dict,
  index,
}: {
  entry: ExperienceEntry;
  locale: Locale;
  dict: Dict;
  index: number;
}) {
  const copy = dict.entries[entry.id];
  const year = entry.period.start.slice(0, 4);
  const isMobileEra = entry.era !== "early";

  return (
    <Reveal
      as="li"
      index={index}
      className="grid grid-cols-1 lg:grid-cols-[5rem_1fr]"
    >
      <span
        aria-hidden
        className="hidden pt-0.5 font-mono text-sm text-muted lg:block"
      >
        {year}
      </span>
      <article className="relative pb-10 pl-8">
        <span aria-hidden className="absolute top-2 bottom-0 left-1 dashed-y" />
        <span
          aria-hidden
          className={cn(
            "absolute top-1.5 left-0 size-3 rounded-full ring-4 ring-bg",
            isMobileEra ? "bg-accent" : "border-2 border-muted bg-bg",
          )}
        />
        <p aria-hidden className="mb-1 font-mono text-xs text-muted lg:hidden">
          {year}
        </p>
        <h3 className="text-xl font-semibold text-text lg:text-[22px]">
          {copy.role}
        </h3>
        <p className="mt-1 font-medium text-text">
          {entry.company}
          {entry.client && (
            <>
              {" "}
              <span aria-hidden className="text-muted">
                →
              </span>
              <span className="sr-only">, {dict.allocatedAt}</span>{" "}
              {entry.client}
            </>
          )}
        </p>
        <p className="mt-1 font-mono text-xs text-muted">
          <time dateTime={entry.period.start}>
            {formatMonth(entry.period.start, locale)}
          </time>
          {" – "}
          <time dateTime={entry.period.end}>
            {formatMonth(entry.period.end, locale)}
          </time>
          {" · "}
          {copy.meta}
        </p>
        <ul className="mt-4 max-w-(--container-prose) space-y-2 text-muted">
          {copy.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3">
              <span
                aria-hidden
                className="mt-[0.7em] size-1 shrink-0 rounded-full bg-muted"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-4 flex flex-wrap gap-2">
          {entry.stack.map((item) => (
            <li key={item.label}>
              <Chip tone={item.tone}>{item.label}</Chip>
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}

function EraGroup({
  era,
  locale,
  dict,
}: {
  era: Era;
  locale: Locale;
  dict: Dict;
}) {
  const entries = experience.filter((e) => e.era === era);
  return (
    <div>
      <EraMarker label={dict.eras[era]} />
      <ol>
        {entries.map((entry, i) => (
          <TimelineEntry
            key={entry.id}
            entry={entry}
            locale={locale}
            dict={dict}
            index={i}
          />
        ))}
      </ol>
    </div>
  );
}

/** 05 · Experience: dashed vertical timeline, newest first (R-08). */
export function Experience({ locale, dict }: SectionProps) {
  const d = dict.experience;
  return (
    <Section id="experience" labelledBy="experience-title">
      <SectionHeader
        index="05"
        eyebrow={d.eyebrow}
        title={d.title}
        titleId="experience-title"
      />
      <EraGroup era="fullstack-ai" locale={locale} dict={d} />
      <EraGroup era="mobile" locale={locale} dict={d} />
      <ExperienceEarlyCareer
        showLabel={d.earlyCareer.show}
        hideLabel={d.earlyCareer.hide}
      >
        <div className="pt-4">
          <EraGroup era="early" locale={locale} dict={d} />
        </div>
      </ExperienceEarlyCareer>
    </Section>
  );
}
