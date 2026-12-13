import { afterEach, describe, expect, it, vi } from "vitest";

async function load(base: string) {
  vi.stubEnv("NEXT_PUBLIC_BASE_PATH", base);
  vi.resetModules();
  return import("./base-path");
}

describe("base path", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("is empty at the root", async () => {
    const { basePath, withBase } = await load("");
    expect(basePath).toBe("");
    expect(withBase("/pt-br/")).toBe("/pt-br/");
  });

  it("prefixes paths with the repo sub-path", async () => {
    const { withBase } = await load("/my-profile");
    expect(withBase("/resume/cv.pdf")).toBe("/my-profile/resume/cv.pdf");
  });

  it("drops a trailing slash", async () => {
    const { basePath } = await load("/profile/");
    expect(basePath).toBe("/profile");
  });
});
