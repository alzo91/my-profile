"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { LocaleSwitch } from "@/components/ui/LocaleSwitch";
import { ThemeSystemButton } from "@/components/ui/ThemeToggle";
import type { Dictionary } from "@/translations";
import type { Locale } from "@/utils/i18n";

const SHEET_ID = "mobile-menu";
const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Menu button + full-screen sheet below 768px (R-01 AC3): closes on link click and
 * Esc, traps focus while open and gives focus back to the button on close.
 * The sheet is always in the DOM (hidden when closed) so the header's scroll-spy
 * can mark its links too.
 */
export function MobileMenu({
  locale,
  common,
  links,
}: {
  locale: Locale;
  common: Dictionary["common"];
  links: { id: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(true);

  useEffect(() => {
    if (!open) return;
    const sheet = sheetRef.current;
    const button = buttonRef.current;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    restoreFocus.current = true;
    sheet?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !sheet) return;
      const items = [...sheet.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !sheet.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (active === last || !sheet.contains(active))
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    // Growing past the mobile breakpoint closes the sheet.
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
      root.style.overflow = prevOverflow;
      if (restoreFocus.current) button?.focus();
    };
  }, [open]);

  function onSheetClick(event: MouseEvent<HTMLDivElement>) {
    const anchor = (event.target as HTMLElement).closest("a");
    // In-page links: let the browser move to the section instead of the button.
    if (anchor && anchor.getAttribute("href")?.startsWith("#")) {
      restoreFocus.current = false;
      setOpen(false);
    }
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={SHEET_ID}
        onClick={() => setOpen(true)}
        className="inline-flex size-11 items-center justify-center rounded-(--radius-button) text-text transition-colors duration-150 hover:text-accent md:hidden"
      >
        <Menu aria-hidden className="size-6" strokeWidth={1.5} />
        <span className="sr-only">{common.nav.openMenu}</span>
      </button>

      <div
        ref={sheetRef}
        id={SHEET_ID}
        role="dialog"
        aria-modal="true"
        aria-label={common.nav.mainLabel}
        onClick={onSheetClick}
        className={
          open
            ? "fixed inset-0 z-10 flex flex-col overflow-y-auto bg-bg bg-dot-grid px-5 pb-8 md:hidden"
            : "hidden"
        }
      >
        <div className="flex h-16 shrink-0 items-center justify-between">
          <span
            aria-hidden
            className="font-mono text-base font-medium text-accent"
          >
            AZ_
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex size-11 items-center justify-center rounded-(--radius-button) text-text transition-colors duration-150 hover:text-accent"
          >
            <X aria-hidden className="size-6" strokeWidth={1.5} />
            <span className="sr-only">{common.nav.closeMenu}</span>
          </button>
        </div>

        <nav aria-label={common.nav.mainLabel} className="mt-6">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  data-nav-link={link.id}
                  className="flex min-h-14 items-center font-display text-3xl font-semibold text-text transition-colors duration-150 hover:text-accent data-[active=true]:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto flex flex-col gap-4 pt-10">
          <LocaleSwitch
            locale={locale}
            labels={common.locale}
            className="text-sm"
          />
          <ButtonLink href="#contact" className="w-full text-base">
            {common.nav.cta}
          </ButtonLink>
          <ThemeSystemButton
            label={common.theme.system}
            className="self-start"
          />
        </div>
      </div>
    </>
  );
}
