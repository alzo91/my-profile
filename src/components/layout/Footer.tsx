import type { SectionProps } from "@/components/sections/types";
import { Container } from "@/components/ui/Container";
import { LocaleSwitch } from "@/components/ui/LocaleSwitch";
import { ThemeSystemButton, ThemeToggle } from "@/components/ui/ThemeToggle";
import { profile } from "@/content/profile";

/** Name, year, "built with" line, language and theme switches (R-13). */
export function Footer({ locale, dict }: SectionProps) {
  const { common } = dict;
  // Static export: the year is fixed at build time.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="font-display font-semibold text-text">
            <span aria-hidden className="mr-2 font-mono text-accent">
              AZ_
            </span>
            {profile.name} · © {year}
          </p>
          <p className="text-sm text-muted">{common.footer.builtWith}</p>
        </div>

        <div
          role="group"
          aria-label={common.footer.preferences}
          className="flex flex-wrap items-center gap-x-4 gap-y-1"
        >
          <LocaleSwitch locale={locale} labels={common.locale} />
          <ThemeToggle labels={common.theme} />
          <ThemeSystemButton label={common.theme.system} />
        </div>
      </Container>
    </footer>
  );
}
