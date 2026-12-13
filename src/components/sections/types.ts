import type { Dictionary } from "@/translations";
import type { Locale } from "@/utils/i18n";

/** Every section receives the locale and the full dictionary. */
export type SectionProps = {
  locale: Locale;
  dict: Dictionary;
};
