import { profile } from "@/content/profile";
import type { Dictionary } from "@/translations";
import { localePath, localeTags, type Locale } from "@/utils/i18n";

/** JSON-LD Person (NF-03). No phone number on the site pages. */
export function personJsonLd(locale: Locale, dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.fullName,
    jobTitle: dict.common.meta.jobTitle,
    description: dict.common.meta.description,
    url: `${profile.siteUrl}${localePath(locale)}`,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Campinas",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    sameAs: [profile.linkedin],
    knowsAbout: [
      "React Native",
      "Flutter",
      "TypeScript",
      "Node.js",
      "NestJS",
      "Next.js",
      "AWS",
      "GraphQL",
      "Claude Code",
      "GitHub Copilot",
      "Model Context Protocol",
      "n8n",
    ],
    knowsLanguage: ["pt-BR", "en"],
    inLanguage: localeTags[locale],
  };
}

/** Serializes JSON-LD safely for an inline <script>. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
