import { describe, expect, it } from "vitest";
import { enUS } from "./en-US";
import { ptBR } from "./pt-BR";

/** Collects the key paths of an object; arrays are compared by item shape. */
function keyPaths(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, i) => keyPaths(item, `${prefix}[${i}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) =>
      keyPaths(v, prefix ? `${prefix}.${k}` : k),
    );
  }
  return [prefix];
}

describe("translations", () => {
  it("pt-BR and en-US have the same keys (R-02 AC3)", () => {
    expect(keyPaths(enUS).sort()).toEqual(keyPaths(ptBR).sort());
  });

  it("has no empty or TODO strings", () => {
    for (const dict of [ptBR, enUS]) {
      const strings = JSON.stringify(dict);
      expect(strings).not.toContain('""');
      expect(strings).not.toMatch(/"TODO"/);
    }
  });
});
