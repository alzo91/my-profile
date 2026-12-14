import { AiPipeline } from "@/components/illustrations/AiPipeline";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { SectionProps } from "./types";

/** 07 · AI in engineering: purple accent, 5 blocks (3 + 2 on desktop), n8n pipeline, closing line (R-10). */
export function AiEngineering({ dict }: SectionProps) {
  const d = dict.ai;
  return (
    <Section id="ai" labelledBy="ai-title" className="isolate overflow-hidden">
      {/* Very subtle purple glow behind the section (02-design.md §3.8). */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 45%, color-mix(in srgb, var(--ai) 8%, transparent), transparent 100%)",
        }}
      />
      <SectionHeader
        index="07"
        eyebrow={d.eyebrow}
        title={d.title}
        titleId="ai-title"
        tone="ai"
      />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {d.blocks.map((block, i) => (
          <Reveal
            as="li"
            key={block.title}
            index={i}
            // 3 + 2 on desktop; the odd last block spans the row on tablets.
            className="flex sm:last:col-span-2 lg:col-span-2 lg:last:col-span-3 lg:[&:nth-child(4)]:col-span-3"
          >
            <Card className="flex-1 p-5">
              <p aria-hidden className="mb-3 font-mono text-xs text-ai">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="text-xl font-semibold text-text">{block.title}</h3>
              <p className="mt-2 text-sm text-muted">{block.body}</p>
            </Card>
          </Reveal>
        ))}
      </ol>
      <Reveal className="mt-6" index={1}>
        <Card className="p-5 lg:p-8">
          <AiPipeline
            label={d.pipeline.label}
            ariaLabel={d.pipeline.ariaLabel}
            steps={d.pipeline.steps}
          />
        </Card>
      </Reveal>
      <Reveal className="mt-12 text-center lg:mt-16">
        <p className="mx-auto max-w-(--container-prose) font-display text-xl font-medium text-text lg:text-2xl">
          {d.closing}
        </p>
      </Reveal>
    </Section>
  );
}
