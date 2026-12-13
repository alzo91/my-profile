import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ptBR } from "@/translations/pt-BR";
import { MobileMenu } from "./MobileMenu";

const links = [
  { id: "about", label: "Sobre" },
  { id: "contact", label: "Contato" },
];

function setup() {
  render(<MobileMenu locale="pt-br" common={ptBR.common} links={links} />);
  const button = screen.getByRole("button", { name: "Abrir menu" });
  const sheet = document.getElementById("mobile-menu")!;
  return { button, sheet };
}

describe("MobileMenu", () => {
  afterEach(cleanup);

  it("opens, closes on Esc and restores focus to the button", () => {
    const { button, sheet } = setup();
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveAttribute("aria-controls", "mobile-menu");
    expect(sheet).toHaveClass("hidden");

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(sheet).not.toHaveClass("hidden");
    expect(sheet).toContainElement(document.activeElement as HTMLElement);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(document.activeElement).toBe(button);
  });

  it("closes when a section link is clicked", () => {
    const { button } = setup();
    fireEvent.click(button);
    fireEvent.click(screen.getByRole("link", { name: "Sobre" }));
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("traps Tab inside the sheet", () => {
    const { button, sheet } = setup();
    fireEvent.click(button);
    const focusables = sheet.querySelectorAll<HTMLElement>("a[href], button");
    const last = focusables[focusables.length - 1];
    last.focus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(document.activeElement).toBe(focusables[0]);
  });
});
