import { describe, expect, it } from "vitest";
import { skillLabel } from "@/components/sections/Skills";
import { enUS } from "@/translations/en-US";
import { ptBR } from "@/translations/pt-BR";
import { skillGroups, skills, skillsByGroup } from "./skills";

describe("skills content (R-09)", () => {
  it("has 7 groups, proof areas first", () => {
    expect(skillGroups).toEqual([
      "mobile",
      "backend",
      "ai",
      "frontend",
      "cloud",
      "quality",
      "architecture",
    ]);
    for (const g of skillGroups)
      expect(skillsByGroup(g).length).toBeGreaterThan(0);
  });

  it.each([
    ["pt-BR", ptBR],
    ["en-US", enUS],
  ])("has no skill label containing RAG in %s", (_, dict) => {
    for (const skill of skills) {
      expect(skillLabel(skill, dict.skills.labels)).not.toMatch(/\bRAG\b/);
    }
  });

  it("lists Ollama with local LLMs in the AI group", () => {
    const ai = skillsByGroup("ai").map((s) =>
      skillLabel(s, ptBR.skills.labels),
    );
    expect(ai).toContain("n8n");
    expect(ai).toContain("Ollama (LLMs locais)");
  });
});
