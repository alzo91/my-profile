import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

afterEach(cleanup);
import { CountUp } from "./CountUp";

beforeAll(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
});

describe("CountUp (R-06 AC3)", () => {
  it("renders the final value before any animation, for screen readers too", () => {
    const { container } = render(
      <CountUp value={10000} suffix="+" localeTag="pt-BR" />,
    );
    expect(screen.getByText("10.000+", { selector: ".sr-only" })).toBeTruthy();
    expect(container.querySelector("[aria-hidden]")?.textContent).toBe(
      "10.000+",
    );
  });

  it("formats per locale", () => {
    render(<CountUp value={10000} suffix="+" localeTag="en-US" />);
    expect(screen.getByText("10,000+", { selector: ".sr-only" })).toBeTruthy();
  });
});
