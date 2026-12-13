"use client";

import { Fragment, type SyntheticEvent } from "react";
import { sectionIds } from "@/content/profile";
import type { Dictionary } from "@/translations";
import { cn } from "@/utils/cn";
import {
  localePath,
  localeTags,
  locales,
  otherLocale,
  type Locale,
} from "@/utils/i18n";

/** "/en/" + "#projects" → "/en/#projects"; empty or bare "#" hashes are dropped. */
export function buildLocaleHref(target: Locale, hash: string): string {
  const id = hash.replace(/^#/, "").trim();
  return id ? `${localePath(target)}#${id}` : localePath(target);
}

/**
 * Hash of the section currently under the header, falling back to `location.hash`.
 * Scrolling does not update the URL, so the scroll position is the better signal.
 */
export function currentSectionHash(): string {
  if (window.scrollY < 8) return window.location.hash;
  let current = "";
  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 96) current = id;
  }
  return current ? `#${current}` : window.location.hash;
}

/**
 * "PT | EN" switch (R-02 AC2). Without JS it is a plain link to the other locale;
 * with JS the href gets the current section's anchor right before navigation.
 */
export function LocaleSwitch({
  locale,
  labels,
  className,
}: {
  locale: Locale;
  labels: Dictionary["common"]["locale"];
  className?: string;
}) {
  const target = otherLocale(locale);

  function syncHref(event: SyntheticEvent<HTMLAnchorElement>) {
    event.currentTarget.href = buildLocaleHref(target, currentSectionHash());
  }

  return (
    <div
      role="group"
      aria-label={labels.switchLabel}
      className={cn("flex items-center font-mono text-xs", className)}
    >
      {locales.map((l, i) => (
        <Fragment key={l}>
          {i > 0 && (
            <span aria-hidden className="text-border">
              |
            </span>
          )}
          {l === locale ? (
            <span
              aria-current="true"
              className="inline-flex min-h-11 min-w-9 items-center justify-center font-medium text-accent"
            >
              {labels.short[l]}
            </span>
          ) : (
            <a
              href={localePath(target)}
              hrefLang={localeTags[target]}
              onClick={syncHref}
              onFocus={syncHref}
              onPointerEnter={syncHref}
              className="inline-flex min-h-11 min-w-9 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:text-accent"
            >
              {labels.short[l]}
              <span className="sr-only" lang={localeTags[target]}>
                {" "}
                · {labels.switchTo}
              </span>
            </a>
          )}
        </Fragment>
      ))}
    </div>
  );
}
