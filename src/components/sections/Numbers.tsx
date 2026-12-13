import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { numbers, type NumberStat } from "@/content/numbers";
import type { Dictionary } from "@/translations";
import { localeTags, type Locale } from "@/utils/i18n";
import { CountUp } from "./numbers/CountUp";
import type { SectionProps } from "./types";

const valueClass =
  "font-display text-[32px] leading-tight font-semibold text-impact sm:text-[40px] lg:text-5xl";

function StatValue({
  stat,
  locale,
  t,
}: {
  stat: NumberStat;
  locale: Locale;
  t: Dictionary["numbers"];
}) {
  if (stat.kind === "count") {
    return (
      <CountUp
        value={stat.value}
        suffix={t.items[stat.id].suffix}
        localeTag={localeTags[locale]}
      />
    );
  }
  const text = t.items[stat.id];
  return (
    <>
      <span aria-hidden className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-muted">{text.before}</span>
        <span className="text-muted">→</span>
        <span>{text.after}</span>
      </span>
      <span className="sr-only">{text.srLabel}</span>
    </>
  );
}

/** "03 · NÚMEROS": four impact stats, count-up once visible (R-06). */
export function Numbers({ locale, dict }: SectionProps) {
  const t = dict.numbers;
  return (
    <Section id="numbers" labelledBy="numbers-title">
      <Reveal>
        <h2 id="numbers-title" className="mb-8 eyebrow text-accent">
          03 · {t.eyebrow}
        </h2>
      </Reveal>
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
        {numbers.map((stat, i) => {
          const text = t.items[stat.id];
          return (
            <li key={stat.id} className="last:col-span-2">
              <Reveal index={i} className="h-full">
                <Card className="flex h-full flex-col p-4 sm:p-6">
                  <p className={valueClass}>
                    <StatValue stat={stat} locale={locale} t={t} />
                  </p>
                  <p className="mt-3 text-sm text-text">{text.caption}</p>
                  <p className="mt-auto pt-3 font-mono text-xs text-muted">
                    {text.context}
                  </p>
                </Card>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
