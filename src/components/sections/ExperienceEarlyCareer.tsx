"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/utils/cn";

/**
 * Collapsible early-career block (R-08 AC3). Closed by default, but the
 * content is always in the HTML; without JS it is shown expanded.
 */
export function ExperienceEarlyCareer({
  showLabel,
  hideLabel,
  children,
}: {
  showLabel: string;
  hideLabel: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const regionId = useId();

  return (
    <div>
      <div className="lg:pl-20">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={regionId}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex min-h-11 items-center gap-2 rounded-(--radius-button) border border-border px-4 py-2 font-mono text-xs text-muted transition-colors duration-150 hover:border-accent/60 hover:text-accent [html:not([data-js])_&]:hidden"
        >
          {open ? hideLabel : showLabel}
          <ChevronDown
            aria-hidden
            strokeWidth={1.5}
            className={cn(
              "size-4 transition-transform duration-300 ease-(--ease-out-quint)",
              open && "rotate-180",
            )}
          />
        </button>
      </div>
      <div
        id={regionId}
        data-open={open}
        className="invisible grid grid-rows-[0fr] transition-[grid-template-rows,visibility] duration-300 ease-(--ease-out-quint) data-[open=true]:visible data-[open=true]:grid-rows-[1fr] [html:not([data-js])_&]:visible [html:not([data-js])_&]:grid-rows-[1fr]"
      >
        <div className="min-h-0 overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
