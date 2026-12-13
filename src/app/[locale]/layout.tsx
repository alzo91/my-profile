import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { profile } from "@/content/profile";
import { getDictionary } from "@/translations";
import { fontVariables } from "@/theme/fonts";
import { themeScript } from "@/theme/theme-script";
import { jsonLdScript, personJsonLd } from "@/utils/seo";
import { isLocale, localePath, localeTags, locales } from "@/utils/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B1220" },
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
  ],
};

/** Absolute URL under the site (base path included); metadataBase would drop the sub-path. */
const abs = (path: string) => `${profile.siteUrl}${path}`;

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = getDictionary(locale).common;
  return {
    metadataBase: new URL(`${profile.siteUrl}/`),
    title: meta.title,
    description: meta.description,
    openGraph: {
      type: "profile",
      url: abs(localePath(locale)),
      siteName: profile.name,
      title: meta.title,
      description: meta.description,
      locale: localeTags[locale].replace("-", "_"),
      images: [
        {
          url: abs(`/og/og-${locale}.png`),
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [abs(`/og/og-${locale}.png`)],
    },
    alternates: {
      canonical: abs(localePath(locale)),
      languages: {
        "pt-BR": abs(localePath("pt-br")),
        "en-US": abs(localePath("en")),
        "x-default": abs(localePath("pt-br")),
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html
      lang={localeTags[locale]}
      data-theme="dark"
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdScript(personJsonLd(locale, dict)),
          }}
        />
      </head>
      <body className="min-h-dvh bg-dot-grid antialiased">
        <SkipLink label={dict.common.skipLink} />
        <Header locale={locale} dict={dict} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  );
}
