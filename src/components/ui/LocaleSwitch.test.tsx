import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ptBR } from "@/translations/pt-BR";
import { buildLocaleHref, LocaleSwitch } from "./LocaleSwitch";

describe("buildLocaleHref", () => {
  it("keeps the section anchor", () => {
    expect(buildLocaleHref("en", "#projects")).toBe("/en/#projects");
    expect(buildLocaleHref("pt-br", "contact")).toBe("/pt-br/#contact");
  });

  it("drops empty hashes", () => {
    expect(buildLocaleHref("en", "")).toBe("/en/");
    expect(buildLocaleHref("en", "#")).toBe("/en/");
  });
});

describe("LocaleSwitch", () => {
  it("marks the current locale and links to the other one with the hash", () => {
    window.location.hash = "#skills";
    render(<LocaleSwitch locale="pt-br" labels={ptBR.common.locale} />);

    expect(screen.getByText("PT")).toHaveAttribute("aria-current", "true");
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/en/");
    expect(link).toHaveAttribute("hreflang", "en-US");

    fireEvent.click(link);
    expect(link.getAttribute("href")).toBe("/en/#skills");
  });
});
