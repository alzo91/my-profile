import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";

type SectionHeaderProps = {
  /** Two-digit section index, e.g. "02". */
  index: string;
  eyebrow: string;
  title: string;
  /** id for the h2, used by <Section labelledBy>. */
  titleId: string;
  lead?: string;
  /** Accent for the eyebrow; AI section uses "ai". */
  tone?: "accent" | "ai";
  align?: "left" | "center";
};

/** Mono eyebrow with index ("02 · SOBRE"), H2, optional muted lead (02-design.md §2.4). */
export function SectionHeader({
  index,
  eyebrow,
  title,
  titleId,
  lead,
  tone = "accent",
  align = "left",
}: SectionHeaderProps) {
  return (
    <Reveal
      className={cn("mb-10 lg:mb-14", align === "center" && "text-center")}
    >
      <p
        className={cn(
          "mb-3 eyebrow",
          tone === "ai" ? "text-ai" : "text-accent",
        )}
      >
        {index} · {eyebrow}
      </p>
      <h2
        id={titleId}
        className="text-[28px] font-semibold text-text lg:text-[40px]"
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "mt-4 max-w-(--container-prose) text-muted",
            align === "center" && "mx-auto",
          )}
        >
          {lead}
        </p>
      )}
    </Reveal>
  );
}
