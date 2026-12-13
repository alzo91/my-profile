"use client";

import { ChevronDown } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import type { Platform, ProjectId } from "@/content/projects";
import { cn } from "@/utils/cn";
import { prefersReducedMotion } from "@/utils/use-in-view";
import {
  filterProjects,
  formatCount,
  matchesFilter,
  projectFilters,
  type ProjectFilter,
} from "./filter";

export type BrowserItem = {
  id: ProjectId;
  featured: boolean;
  platforms: Platform[];
  nativeModule: boolean;
  /** Server-rendered card body (eyebrow, name, one-liner, chips, links). */
  summary: ReactNode;
  /** Server-rendered detail rows; stays in the HTML while collapsed. */
  details: ReactNode;
};

type Labels = {
  filters: Record<ProjectFilter, string>;
  filterGroup: string;
  count: string;
  expand: string;
  collapse: string;
};

const FADE_MS = 150;

/**
 * Interactive leaf of the Projects section: filter chips, result count (aria-live)
 * and one-at-a-time expansion (R-07 AC3, AC5). Card content comes from the server.
 */
export function ProjectsBrowser({
  items,
  labels,
}: {
  items: BrowserItem[];
  labels: Labels;
}) {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [expanded, setExpanded] = useState<ProjectId | null>(null);
  const [fading, setFading] = useState(false);
  const fadeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const visibleCount = filterProjects(items, filter).length;

  function apply(next: ProjectFilter) {
    setFilter(next);
    setExpanded((current) => {
      const item = items.find((i) => i.id === current);
      return item && matchesFilter(item, next) ? current : null;
    });
  }

  function changeFilter(next: ProjectFilter) {
    if (next === filter) return;
    if (prefersReducedMotion()) {
      apply(next);
      return;
    }
    if (typeof document.startViewTransition === "function") {
      document.startViewTransition(() => flushSync(() => apply(next)));
      return;
    }
    // Plain fade fallback: out, swap, in.
    clearTimeout(fadeTimer.current);
    setFading(true);
    fadeTimer.current = setTimeout(() => {
      apply(next);
      setFading(false);
    }, FADE_MS);
  }

  const featured = items.filter((i) => i.featured);
  const others = items.filter((i) => !i.featured);

  function renderItem(item: BrowserItem, index: number, large: boolean) {
    const isOpen = expanded === item.id;
    const detailsId = `project-${item.id}-details`;
    return (
      <li
        key={item.id}
        hidden={!matchesFilter(item, filter)}
        className={cn(isOpen && "col-span-full")}
      >
        <Reveal index={index} className="h-full">
          <Card
            as="article"
            interactive
            className={cn("flex h-full flex-col", large ? "p-6 lg:p-8" : "p-5")}
          >
            {item.summary}
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={detailsId}
              onClick={() => setExpanded(isOpen ? null : item.id)}
              className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start rounded-(--radius-button) text-sm font-medium text-accent hover:underline"
            >
              {isOpen ? labels.collapse : labels.expand}
              <ChevronDown
                aria-hidden
                strokeWidth={1.5}
                className={cn(
                  "size-4 transition-transform duration-300 ease-(--ease-out-quint)",
                  isOpen && "rotate-180",
                )}
              />
            </button>
            <div
              id={detailsId}
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-(--ease-out-quint)",
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <div className="mt-4 border-t border-border pt-4">
                  {item.details}
                </div>
              </div>
            </div>
          </Card>
        </Reveal>
      </li>
    );
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-3">
        <div
          role="group"
          aria-label={labels.filterGroup}
          className="flex flex-wrap gap-2"
        >
          {projectFilters.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => changeFilter(f)}
                className={cn(
                  "min-h-11 rounded-(--radius-chip) border px-4 py-2 font-mono text-xs transition-colors duration-150",
                  active
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border text-muted hover:border-accent/60 hover:text-text",
                )}
              >
                {labels.filters[f]}
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="font-mono text-xs text-muted">
          {formatCount(labels.count, visibleCount)}
        </p>
      </div>

      <div
        className={cn("transition-opacity duration-150", fading && "opacity-0")}
      >
        <ul className="grid gap-5 lg:grid-cols-2">
          {featured.map((item, i) => renderItem(item, i, true))}
        </ul>
        <ul
          className={cn(
            "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
            featured.some((i) => matchesFilter(i, filter)) && "mt-5",
          )}
        >
          {others.map((item, i) => renderItem(item, i, false))}
        </ul>
      </div>
    </div>
  );
}
