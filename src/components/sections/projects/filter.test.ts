import { describe, expect, it } from "vitest";
import { projectIds, projects } from "@/content/projects";
import { enUS } from "@/translations/en-US";
import { ptBR } from "@/translations/pt-BR";
import {
  filterProjects,
  formatCount,
  projectFilters,
  type ProjectFilter,
} from "./filter";

describe("project filters (R-07 AC5)", () => {
  const ids = (filter: ProjectFilter) =>
    filterProjects(projects, filter).map((p) => p.id);

  it("counts projects per filter", () => {
    const counts = Object.fromEntries(
      projectFilters.map((f) => [f, filterProjects(projects, f).length]),
    );
    expect(counts).toEqual({
      all: 7,
      mobile: 6,
      web: 3,
      backend: 2,
      native: 2,
    });
  });

  it("matches the expected projects", () => {
    expect(ids("web")).toEqual(["fieldy", "socialImpact", "monitorRondaweb"]);
    expect(ids("backend")).toEqual(["fieldy", "controlKm"]);
    expect(ids("native")).toEqual(["fieldy", "rondawebPatrol"]);
    expect(ids("mobile")).not.toContain("monitorRondaweb");
  });

  it("formats the live count", () => {
    expect(formatCount(ptBR.projects.count, 3)).toBe("3 projetos");
    expect(formatCount(enUS.projects.count, 7)).toBe("7 projects");
  });
});

describe("project content (R-07 AC1, AC2, AC4, AC6)", () => {
  it("has the 7 projects, Casas Bahia Pay and Fieldy featured first", () => {
    expect(projects.map((p) => p.id)).toEqual([...projectIds]);
    expect(projects.filter((p) => p.featured).map((p) => p.id)).toEqual([
      "casasBahiaPay",
      "fieldy",
    ]);
  });

  it.each(projects.map((p) => [p.id, p] as const))(
    "%s has every field a card needs",
    (id, project) => {
      expect(project.platforms.length).toBeGreaterThan(0);
      expect(project.chips.length).toBeGreaterThan(0);
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.period.start).toBeGreaterThan(2000);
      for (const dict of [ptBR, enUS]) {
        const text = dict.projects.items[id];
        for (const field of [
          "name",
          "domain",
          "company",
          "oneLiner",
        ] as const) {
          expect(text[field]).toBeTruthy();
        }
      }
      // Internal apps show a tag instead of store links.
      if (project.internal) expect(project.links).toEqual({});
      for (const url of Object.values(project.links)) {
        expect(url).toMatch(/^https:\/\//);
      }
    },
  );

  it("ControlKM links to Google Play only; Fieldy links to both stores and the web", () => {
    const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
    expect(byId.controlKm.internal).toBeUndefined();
    expect(Object.keys(byId.controlKm.links)).toEqual(["googlePlay"]);
    expect(Object.keys(byId.fieldy.links).sort()).toEqual([
      "appStore",
      "googlePlay",
      "web",
    ]);
  });

  it("shows no R$ values for Casas Bahia Pay", () => {
    for (const dict of [ptBR, enUS]) {
      expect(JSON.stringify(dict.projects.items.casasBahiaPay)).not.toMatch(
        /R\$/,
      );
    }
  });
});
