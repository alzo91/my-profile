"use client";

import { Sparkles } from "lucide-react";
import { cn } from "@/utils/cn";
import { useInView } from "@/utils/use-in-view";

/**
 * Index of the LLM step, highlighted in purple.
 * Steps: XML → JSON → Llama 3.2 · Ollama → Vehicles → PostgreSQL.
 */
const LLM_STEP = 2;

/** Dashes travel along the flow once when in view (02-design.md §4, 1.5 s). */
const css = `
.ai-pipe-dash {
  stroke: color-mix(in srgb, var(--ai) 55%, var(--border));
  stroke-width: 1.5;
  stroke-dasharray: 5 5;
  fill: none;
}
.ai-pipe[data-inview="true"] .ai-pipe-dash {
  animation: ai-pipe-travel 1.5s var(--ease-out-quint) 1 both;
  animation-delay: calc(var(--step, 0) * 120ms);
}
@keyframes ai-pipe-travel {
  from { stroke-dashoffset: 60; }
  to { stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ai-pipe[data-inview="true"] .ai-pipe-dash { animation: none; }
}
`;

function Connector({ step }: { step: number }) {
  const style = { "--step": step } as React.CSSProperties;
  return (
    <span
      aria-hidden
      className="flex shrink-0 flex-col items-center text-muted lg:min-w-8 lg:flex-1 lg:shrink lg:flex-row"
    >
      {/* Vertical on mobile */}
      <svg className="h-7 w-4 lg:hidden" style={style}>
        <line className="ai-pipe-dash" x1="50%" y1="0" x2="50%" y2="100%" />
      </svg>
      <svg
        className="h-2 w-4 lg:hidden"
        viewBox="0 0 16 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M4 1l4 5 4-5" />
      </svg>
      {/* Horizontal on desktop */}
      <svg className="hidden h-4 w-full min-w-0 flex-1 lg:block" style={style}>
        <line className="ai-pipe-dash" x1="0" y1="50%" x2="100%" y2="50%" />
      </svg>
      <svg
        className="hidden h-4 w-2 lg:block"
        viewBox="0 0 8 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M1 4l5 4-5 4" />
      </svg>
    </span>
  );
}

/** n8n + local LLM pipeline as an HTML flow with dashed SVG connectors (R-10 AC2). */
export function AiPipeline({
  label,
  ariaLabel,
  steps,
}: {
  label: string;
  ariaLabel: string;
  steps: readonly string[];
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);

  return (
    <div ref={ref} className="ai-pipe" data-inview={inView}>
      <style>{css}</style>
      <p className="mb-5 eyebrow text-ai">{label}</p>
      <ol
        aria-label={ariaLabel}
        className="flex flex-col items-center lg:flex-row lg:items-center"
      >
        {steps.map((step, i) => {
          const isLlm = i === LLM_STEP;
          return (
            <li
              key={step}
              className={cn(
                "flex flex-col items-center lg:flex-row",
                i > 0 && "min-w-0 lg:flex-1",
              )}
            >
              {i > 0 && <Connector step={i - 1} />}
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-(--radius-button) border bg-surface-raised px-3.5 py-2 font-mono text-xs whitespace-nowrap",
                  isLlm ? "border-ai/60 text-ai" : "border-border text-text",
                )}
              >
                {isLlm && (
                  <Sparkles
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-3.5"
                  />
                )}
                {step}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
