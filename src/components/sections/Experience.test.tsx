import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { getDictionary } from "@/translations";
import { Experience } from "./Experience";

beforeAll(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
      unobserve() {}
    },
  );
});

describe("Experience section (R-08)", () => {
  it("renders all 6 roles, with early career collapsed but in the HTML", () => {
    const dict = getDictionary("pt-br");
    render(<Experience locale="pt-br" dict={dict} />);

    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(6);
    expect(
      screen.getByText(dict.experience.entries.rhemasystem.role),
    ).toBeInTheDocument();
    expect(screen.getAllByText("dez/2025").length).toBeGreaterThan(0);

    const toggle = screen.getByRole("button", {
      name: dict.experience.earlyCareer.show,
    });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle).toHaveTextContent(dict.experience.earlyCareer.hide);
  });
});
