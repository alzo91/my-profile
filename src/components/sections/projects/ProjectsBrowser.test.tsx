import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

afterEach(cleanup);
import { projects } from "@/content/projects";
import { ProjectsBrowser, type BrowserItem } from "./ProjectsBrowser";

beforeAll(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  // Reduced motion: filter changes apply synchronously.
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
});

const items: BrowserItem[] = projects.map((p) => ({
  id: p.id,
  featured: p.featured,
  platforms: p.platforms,
  nativeModule: p.nativeModule,
  summary: <h3>{p.id}</h3>,
  details: <p>details of {p.id}</p>,
}));

const labels = {
  filters: {
    all: "All",
    mobile: "Mobile",
    web: "Web",
    backend: "Backend",
    native: "Native modules",
  },
  filterGroup: "Filter projects",
  count: "{n} projects",
  expand: "See details",
  collapse: "Close",
};

describe("ProjectsBrowser (R-07 AC3, AC5)", () => {
  it("filters and announces the count", () => {
    render(<ProjectsBrowser items={items} labels={labels} />);
    expect(screen.getByText("7 projects")).toHaveAttribute(
      "aria-live",
      "polite",
    );
    const web = screen.getByRole("button", { name: "Web" });
    fireEvent.click(web);
    expect(web).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("3 projects")).toBeInTheDocument();
    expect(screen.getByText("controlKm").closest("li")).not.toBeVisible();
  });

  it("expands one card at a time with aria-expanded/aria-controls", () => {
    render(<ProjectsBrowser items={items} labels={labels} />);
    const [first, second] = screen.getAllByRole("button", {
      name: /See details/,
    });
    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    const region = document.getElementById(
      first.getAttribute("aria-controls")!,
    );
    expect(region).toHaveTextContent("details of casasBahiaPay");
    fireEvent.click(second);
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(second).toHaveAttribute("aria-expanded", "true");
  });
});
