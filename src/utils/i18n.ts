import { withBase } from "@/utils/base-path";

export const locales = ["pt-br", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt-br";

/** BCP 47 tag for <html lang>, hreflang and Intl formatters. */
export const localeTags: Record<Locale, string> = {
  "pt-br": "pt-BR",
  en: "en-US",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === "pt-br" ? "en" : "pt-br";
}

/** Path of the home page in a locale, e.g. "/pt-br/". Without base path: for next/link and siteUrl joins. */
export function localePath(locale: Locale): string {
  return `/${locale}/`;
}

/** Same as `localePath`, base path included: for raw <a href> and scripts. */
export function localeHref(locale: Locale): string {
  return withBase(localePath(locale));
}

/** Formats a "YYYY-MM" string as "dez/2025" (pt) or "Dec 2025" (en). */
export function formatMonth(yearMonth: string, locale: Locale): string {
  const [year, month] = yearMonth.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, 1));
  const tag = localeTags[locale];
  const m = new Intl.DateTimeFormat(tag, { month: "short", timeZone: "UTC" })
    .format(date)
    .replace(".", "");
  return locale === "pt-br" ? `${m}/${year}` : `${m} ${year}`;
}
