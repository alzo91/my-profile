import type { Project } from "@/content/projects";

/** Filter chips, in display order (R-07 AC5). */
export const projectFilters = [
  "all",
  "mobile",
  "web",
  "backend",
  "native",
] as const;
export type ProjectFilter = (typeof projectFilters)[number];

type Filterable = Pick<Project, "platforms" | "nativeModule">;

export function matchesFilter(
  project: Filterable,
  filter: ProjectFilter,
): boolean {
  if (filter === "all") return true;
  if (filter === "native") return project.nativeModule;
  return project.platforms.includes(filter);
}

export function filterProjects<T extends Filterable>(
  projects: readonly T[],
  filter: ProjectFilter,
): T[] {
  return projects.filter((p) => matchesFilter(p, filter));
}

/** "{n} projetos" → "3 projetos". */
export function formatCount(template: string, n: number): string {
  return template.replace("{n}", String(n));
}
