"use client";

import type { ElementType, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { useInView } from "@/utils/use-in-view";

type RevealProps = {
  children: ReactNode;
  /** Position in a staggered group: delay = index × 60 ms. */
  index?: number;
  as?: ElementType;
  className?: string;
};

/** Fade + 12px rise once 15% visible (02-design.md §4). Content stays visible without JS. */
export function Reveal({
  children,
  index = 0,
  as: Tag = "div",
  className,
}: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>(0.15);
  return (
    <Tag
      ref={ref}
      className={cn("reveal", className)}
      data-visible={inView}
      style={{ "--reveal-index": index } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
