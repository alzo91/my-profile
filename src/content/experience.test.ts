import { describe, expect, it } from "vitest";
import { enUS } from "@/translations/en-US";
import { ptBR } from "@/translations/pt-BR";
import { experience } from "./experience";

describe("experience content (R-08)", () => {
  it("has 6 entries, newest first", () => {
    expect(experience.map((e) => e.id)).toEqual([
      "invillia",
      "pasquali",
      "fieldy",
      "ineltec-mobile",
      "rhemasystem",
      "ineltec-support",
    ]);
    const starts = experience.map((e) => e.period.start);
    expect(starts).toEqual([...starts].sort().reverse());
  });

  it("has valid year-month periods with start <= end", () => {
    for (const { period } of experience) {
      expect(period.start).toMatch(/^\d{4}-\d{2}$/);
      expect(period.end).toMatch(/^\d{4}-\d{2}$/);
      expect(period.start <= period.end).toBe(true);
    }
  });

  it.each([
    ["pt-BR", ptBR],
    ["en-US", enUS],
  ])("has 2–4 bullets per entry in %s", (_, dict) => {
    for (const entry of experience) {
      const { bullets, role } = dict.experience.entries[entry.id];
      expect(role).toBeTruthy();
      expect(bullets.length).toBeGreaterThanOrEqual(2);
      expect(bullets.length).toBeLessThanOrEqual(4);
    }
  });

  it("does not publish R$ values for Casas Bahia Pay", () => {
    for (const dict of [ptBR, enUS]) {
      expect(JSON.stringify(dict.experience)).not.toMatch(/R\$/);
    }
  });

  it("has stack chips for every entry", () => {
    for (const entry of experience)
      expect(entry.stack.length).toBeGreaterThan(0);
  });
});
