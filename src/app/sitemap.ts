import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { localePath, localeTags, locales } from "@/utils/i18n";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((l) => [localeTags[l], `${profile.siteUrl}${localePath(l)}`]),
  );
  return locales.map((locale) => ({
    url: `${profile.siteUrl}${localePath(locale)}`,
    changeFrequency: "monthly",
    priority: locale === "pt-br" ? 1 : 0.9,
    alternates: { languages },
  }));
}
