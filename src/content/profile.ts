import { basePath, withBase } from "@/utils/base-path";
import type { Locale } from "@/utils/i18n";

/** Language-neutral personal facts. Copy that people read lives in src/translations. */
export const profile = {
  name: "Alisson Zotarelli",
  fullName: "Alisson Lucas Zotarelli de Oliveira",
  email: "alzo.zotarelli@gmail.com",
  linkedin: "https://www.linkedin.com/in/alisson-zotarelli-72188456",
  githubUser: "alzo91",
  /** Absolute URL of the site root, base path included, no trailing slash. */
  siteUrl: `https://alzo91.github.io${basePath}`,
  /** Résumé PDF in the page's language (R-12). */
  resumePath: {
    "pt-br": withBase("/resume/alisson-zotarelli-resume-pt-br.pdf"),
    en: withBase("/resume/alisson-zotarelli-resume-en.pdf"),
  } satisfies Record<Locale, string>,
  location: "Campinas - SP",
} as const;

/** Section anchors, in page order (R-01 AC1). */
export const sectionIds = [
  "hero",
  "about",
  "numbers",
  "projects",
  "experience",
  "skills",
  "ai",
  "certifications",
  "contact",
] as const;
export type SectionId = (typeof sectionIds)[number];

/** Sections shown in the header nav. */
export const navSectionIds = [
  "about",
  "projects",
  "experience",
  "skills",
  "ai",
  "contact",
] as const satisfies readonly SectionId[];
