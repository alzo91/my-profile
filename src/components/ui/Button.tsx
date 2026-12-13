import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent/90 border border-accent",
  secondary:
    "border border-border text-text hover:border-accent/60 hover:text-accent",
  ghost: "text-muted hover:text-accent",
};

export const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-(--radius-button) px-4 py-2.5 text-sm font-medium transition-colors duration-150 min-h-11";

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(buttonBase, variants[variant], className);
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  children: ReactNode;
  /** External link: opens a new tab with rel="noopener noreferrer" (R-07 AC7). */
  external?: boolean;
};

/** Link styled as a button. Use for CTAs, store links and downloads. */
export function ButtonLink({
  variant = "primary",
  external,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      className={buttonClass(variant, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
