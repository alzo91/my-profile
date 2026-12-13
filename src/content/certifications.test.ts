import { describe, expect, it } from "vitest";
import { certifications } from "./certifications";

describe("certifications content (R-11)", () => {
  it("has 9 items", () => {
    expect(certifications).toHaveLength(9);
  });

  it("links each item to an https certificate URL", () => {
    for (const cert of certifications) {
      expect(new URL(cert.url).protocol).toBe("https:");
      expect(cert.title).toBeTruthy();
      expect(cert.issuer).toBeTruthy();
      expect(cert.year).toBeGreaterThan(2000);
    }
  });

  it("has unique URLs", () => {
    const urls = certifications.map((c) => c.url);
    expect(new Set(urls).size).toBe(urls.length);
  });
});
