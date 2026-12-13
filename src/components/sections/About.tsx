import { GraduationCap, Languages, MapPin } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { SectionProps } from "./types";

/** "02 · SOBRE": three short paragraphs + facts card (R-05). */
export function About({ dict }: SectionProps) {
  const t = dict.about;
  const facts = [
    { Icon: MapPin, text: t.facts.location },
    { Icon: Languages, text: t.facts.english },
    { Icon: GraduationCap, text: t.facts.education },
  ];

  return (
    <Section id="about" labelledBy="about-title">
      <SectionHeader
        index="02"
        eyebrow={t.eyebrow}
        title={t.title}
        titleId="about-title"
      />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
        <div className="max-w-[68ch] space-y-5 text-text">
          {t.paragraphs.map((paragraph, i) => (
            <Reveal key={i} index={i} as="p">
              {paragraph}
            </Reveal>
          ))}
        </div>
        <Reveal index={t.paragraphs.length} className="lg:self-start">
          <Card className="p-6">
            <h3 className="sr-only">{t.facts.label}</h3>
            <ul className="space-y-3 text-sm text-text">
              {facts.map(({ Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon
                    aria-hidden
                    strokeWidth={1.5}
                    className="mt-0.5 size-4 shrink-0 text-accent"
                  />
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-border pt-5">
              <p className="mb-2 eyebrow text-muted">{t.facts.domainsLabel}</p>
              <p className="text-sm text-text">{t.facts.domains}</p>
            </div>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
