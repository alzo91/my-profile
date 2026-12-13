import Link from "next/link";
import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "@/theme/fonts";
import { themeScript } from "@/theme/theme-script";

export const metadata: Metadata = {
  title: "404 · Alisson Zotarelli",
};

/** Exported as 404.html, which GitHub Pages serves for unknown paths. */
export default function GlobalNotFound() {
  return (
    <html
      lang="pt-BR"
      data-theme="dark"
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="grid min-h-dvh place-items-center bg-dot-grid p-6 text-center antialiased">
        <main>
          <p className="eyebrow text-accent">{"// 404"}</p>
          <h1 className="mt-3 text-3xl font-semibold">
            Página não encontrada · Page not found
          </h1>
          <nav
            aria-label="Idioma / Language"
            className="mt-6 flex justify-center gap-4"
          >
            <Link className="text-accent underline" href="/pt-br/">
              Voltar ao início
            </Link>
            <Link className="text-accent underline" href="/en/">
              Back to home
            </Link>
          </nav>
        </main>
      </body>
    </html>
  );
}
