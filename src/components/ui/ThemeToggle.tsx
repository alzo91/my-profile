"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import type { Dictionary } from "@/translations";
import { THEME_STORAGE_KEY } from "@/theme/theme-script";
import { cn } from "@/utils/cn";

type Theme = "light" | "dark";
type ThemeLabels = Dictionary["common"]["theme"];

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

/** Follows OS theme changes while the visitor has not picked a theme. */
function useSystemThemeSync() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      if (!storedTheme()) applyTheme(systemTheme());
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
}

/**
 * Light ↔ dark toggle (R-03 AC2). The theme lives in `html[data-theme]`, so several
 * toggles stay in sync and SSR output never depends on it: the icon and the
 * accessible name are switched by CSS (`dark:` variant), not by React state.
 */
export function ThemeToggle({
  labels,
  className,
}: {
  labels: ThemeLabels;
  className?: string;
}) {
  useSystemThemeSync();

  function toggle() {
    const current =
      document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark";
    const next: Theme = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* storage unavailable: the choice lasts for this page view */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      title={labels.toggle}
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-(--radius-button) text-muted transition-colors duration-150 hover:text-accent",
        className,
      )}
    >
      {/* Dark theme active → offer light. */}
      <span className="hidden dark:inline-flex">
        <Sun aria-hidden className="size-5" strokeWidth={1.5} />
        <span className="sr-only">{labels.toLight}</span>
      </span>
      {/* Light theme active → offer dark. */}
      <span className="inline-flex dark:hidden">
        <Moon aria-hidden className="size-5" strokeWidth={1.5} />
        <span className="sr-only">{labels.toDark}</span>
      </span>
    </button>
  );
}

/** Forgets the saved choice and goes back to `prefers-color-scheme` (fallback dark). */
export function ThemeSystemButton({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  function reset() {
    try {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    try {
      applyTheme(systemTheme());
    } catch {
      applyTheme("dark");
    }
  }

  return (
    <button
      type="button"
      onClick={reset}
      className={cn(
        "inline-flex min-h-11 items-center text-sm text-muted underline-offset-4 transition-colors duration-150 hover:text-accent hover:underline",
        className,
      )}
    >
      {label}
    </button>
  );
}
