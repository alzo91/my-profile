import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { COPY_CONFIRMATION_MS, CopyButton } from "./CopyButton";

describe("CopyButton (R-12 AC1)", () => {
  const writeText = vi.fn().mockResolvedValue(undefined);

  beforeEach(() => {
    vi.useFakeTimers();
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    writeText.mockClear();
  });

  it("copies the text and shows the confirmation for 2 s", async () => {
    render(
      <CopyButton
        text="me@example.com"
        label="Copiar e-mail"
        copiedLabel="Copiado!"
      />,
    );
    const button = screen.getByRole("button", { name: "Copiar e-mail" });

    await act(async () => {
      fireEvent.click(button);
    });

    expect(writeText).toHaveBeenCalledWith("me@example.com");
    expect(button).toHaveTextContent("Copiado!");
    const live = document.querySelector('[aria-live="polite"]');
    expect(live).toHaveTextContent("Copiado!");

    act(() => {
      vi.advanceTimersByTime(COPY_CONFIRMATION_MS);
    });
    expect(button).toHaveTextContent("Copiar e-mail");
    expect(live).toHaveTextContent("");
  });

  it("selects the fallback text when the Clipboard API is unavailable", async () => {
    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    });
    render(
      <>
        <span id="target">me@example.com</span>
        <CopyButton
          text="me@example.com"
          label="Copy e-mail"
          copiedLabel="Copied!"
          fallbackTargetId="target"
        />
      </>,
    );
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy e-mail" }));
    });
    expect(window.getSelection()?.toString()).toBe("me@example.com");
    expect(screen.getByRole("button")).toHaveTextContent("Copy e-mail");
  });
});
