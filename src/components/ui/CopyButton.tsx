"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/utils/cn";

/** How long the "Copied!" confirmation stays on screen. */
export const COPY_CONFIRMATION_MS = 2000;

/** Selects the text of an element so the visitor can copy it by hand. */
function selectText(id: string) {
  const el = document.getElementById(id);
  const selection = window.getSelection();
  if (!el || !selection) return;
  const range = document.createRange();
  range.selectNodeContents(el);
  selection.removeAllRanges();
  selection.addRange(range);
}

/**
 * Copies `text` to the clipboard and confirms for 2 s, announced via aria-live (R-12 AC1).
 * Without the Clipboard API it selects the text of `fallbackTargetId` instead.
 */
export function CopyButton({
  text,
  label,
  copiedLabel,
  fallbackTargetId,
  className,
}: {
  text: string;
  label: string;
  copiedLabel: string;
  fallbackTargetId?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function handleClick() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("no clipboard");
      await navigator.clipboard.writeText(text);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), COPY_CONFIRMATION_MS);
    } catch {
      if (fallbackTargetId) selectText(fallbackTargetId);
    }
  }

  const Icon = copied ? Check : Copy;
  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={cn(
          "inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-(--radius-button) px-2.5 text-xs text-muted transition-colors duration-150 hover:text-accent",
          copied && "text-accent",
          className,
        )}
      >
        <Icon aria-hidden strokeWidth={1.5} className="size-4" />
        <span className="sr-only sm:not-sr-only">
          {copied ? copiedLabel : label}
        </span>
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </>
  );
}
