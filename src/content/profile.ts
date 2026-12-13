/** Language-neutral personal facts. Copy that people read lives in src/translations. */
export const profile = {
  name: "Alisson Zotarelli",
  fullName: "Alisson Lucas Zotarelli de Oliveira",
  email: "alzo.zotarelli@gmail.com",
  linkedin: "https://www.linkedin.com/in/alisson-zotarelli",
  githubUser: "alzo91",
  siteUrl: "https://alzo91.github.io",
  resumePath: "/resume/alisson-zotarelli-cv-pt-br.pdf",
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
