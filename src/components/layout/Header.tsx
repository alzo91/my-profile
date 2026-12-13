import type { SectionProps } from "@/components/sections/types";
import { buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LocaleSwitch } from "@/components/ui/LocaleSwitch";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navSectionIds, profile } from "@/content/profile";
import { HeaderEffects } from "./HeaderEffects";
import { MobileMenu } from "./MobileMenu";

const HEADER_ID = "site-header";

/**
 * Sticky 64px header (02-design.md §3.1). Server-rendered; scroll state, scroll-spy
 * and the mobile sheet are small client leaves. The blurred background is a sibling
 * layer (not an ancestor of the sheet), so `backdrop-filter` never traps the
 * fixed-position mobile sheet.
 */
export function Header({ locale, dict }: SectionProps) {
  const { common } = dict;
  const links = navSectionIds.map((id) => ({ id, label: common.nav[id] }));

  return (
    <header
      id={HEADER_ID}
      data-scrolled="false"
      className="group sticky top-0 z-50 h-16"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-200 group-data-[scrolled=true]:border-border group-data-[scrolled=true]:bg-surface/80 group-data-[scrolled=true]:backdrop-blur-md"
      />
      <Container className="flex h-full items-center gap-4">
        <a
          href="#hero"
          className="mr-auto inline-flex min-h-11 items-center gap-3 rounded-md"
        >
          <span
            aria-hidden
            className="font-mono text-base font-medium text-accent"
          >
            AZ_
          </span>
          <span className="hidden font-display text-base font-semibold text-text lg:inline">
            {profile.name}
          </span>
          <span className="sr-only lg:hidden">
            {profile.name} · {common.nav.home}
          </span>
        </a>

        <nav aria-label={common.nav.mainLabel} className="hidden md:block">
          <ul className="flex items-center gap-1 lg:gap-2">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  data-nav-link={link.id}
                  className="relative inline-flex min-h-11 items-center rounded-md px-2 text-sm text-muted transition-colors duration-150 hover:text-text data-[active=true]:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <LocaleSwitch
            locale={locale}
            labels={common.locale}
            className="hidden md:flex"
          />
          <ThemeToggle labels={common.theme} />
          <a
            href="#contact"
            className={buttonClass("primary", "ml-2 hidden lg:inline-flex")}
          >
            {common.nav.cta}
          </a>
          <MobileMenu locale={locale} common={common} links={links} />
        </div>
      </Container>
      <HeaderEffects headerId={HEADER_ID} />
    </header>
  );
}
