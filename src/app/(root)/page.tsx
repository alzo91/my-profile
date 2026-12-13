import Link from "next/link";
import { localeHref } from "@/utils/i18n";
/**
 * "/" → /pt-br/ when the browser prefers Portuguese, else /en/ (R-02 AC1).
 * Static export has no middleware, so this is an inline script plus a no-JS link list.
 */
const redirectScript = `(function(){var l=(navigator.languages&&navigator.languages[0])||navigator.language||'';location.replace(/^pt\\b/i.test(l)?${JSON.stringify(localeHref("pt-br"))}:${JSON.stringify(localeHref("en"))});})();`;

export default function RootPage() {
  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <div>
        <p className="font-display text-2xl font-semibold">Alisson Zotarelli</p>
        <p className="mt-2 text-muted">Senior Software Engineer</p>
        <nav
          aria-label="Idioma / Language"
          className="mt-6 flex justify-center gap-4"
        >
          <Link
            className="text-accent underline"
            href="/pt-br/"
            hrefLang="pt-BR"
          >
            Português
          </Link>
          <Link className="text-accent underline" href="/en/" hrefLang="en-US">
            English
          </Link>
        </nav>
      </div>
    </main>
  );
}
