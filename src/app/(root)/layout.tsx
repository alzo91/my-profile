import type { Metadata } from "next";
import "../globals.css";
import { fontVariables } from "@/theme/fonts";
import { themeScript } from "@/theme/theme-script";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Alisson Zotarelli · Senior Software Engineer",
  alternates: { canonical: `${profile.siteUrl}/pt-br/` },
};

/** Root layout for "/" only: the language redirect page. */
export default function RootRedirectLayout({ children }: LayoutProps<"/">) {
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
      <body className="min-h-dvh bg-dot-grid antialiased">{children}</body>
    </html>
  );
}
