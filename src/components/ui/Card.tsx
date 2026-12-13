import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Surface card: border + 1-step lighter surface (dark) / border + soft shadow (light).
 * `interactive` adds the hover lift (−2px, border → accent 40%).
 */
export function Card({
  children,
  className,
  interactive,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag
      className={cn(
        "rounded-(--radius-card) border border-border bg-surface shadow-(--shadow-card)",
        interactive &&
          "transition-[transform,border-color] duration-150 ease-(--ease-out-quint) hover:-translate-y-0.5 hover:border-accent/40",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
