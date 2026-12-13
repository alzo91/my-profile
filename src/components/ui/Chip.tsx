import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export type ChipTone = "mobile" | "backend" | "ai" | "neutral";

const dotClass: Record<ChipTone, string> = {
  mobile: "bg-accent",
  backend: "bg-cloud",
  ai: "bg-ai",
  neutral: "bg-muted",
};

/** Mono 12px chip with a category dot (teal mobile, blue backend/cloud, purple AI). */
export function Chip({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: ChipTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-(--radius-chip) border border-border px-2.5 py-1 font-mono text-xs text-muted",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn("size-1.5 shrink-0 rounded-full", dotClass[tone])}
      />
      {children}
    </span>
  );
}
