import type { Locale } from "@/utils/i18n";
import { enUS } from "./en-US";
import { ptBR, type Dictionary } from "./pt-BR";

export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = {
  "pt-br": ptBR,
  en: enUS,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
