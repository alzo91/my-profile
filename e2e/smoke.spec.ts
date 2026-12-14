import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { getDictionary } from "../src/translations";
import { locales, type Locale } from "../src/utils/i18n";

const themes = ["dark", "light"] as const;

async function open(
  page: Page,
  locale: Locale,
  theme?: (typeof themes)[number],
) {
  if (theme) {
    await page.addInitScript((t) => {
      // Only the first load: a reload must keep what the page itself stored.
      try {
        if (!sessionStorage.getItem("e2e-theme-set")) {
          localStorage.setItem("theme", t);
          sessionStorage.setItem("e2e-theme-set", "1");
        }
      } catch {}
    }, theme);
  }
  // Relative to baseURL, so the Pages base path is kept.
  await page.goto(`${locale}/`);
  if (theme)
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
}

for (const locale of locales) {
  const dict = getDictionary(locale);

  test.describe(`${locale}`, () => {
    for (const theme of themes) {
      test(`${theme}: no accessibility violations (WCAG 2 A/AA)`, async ({
        page,
      }) => {
        await page.emulateMedia({ reducedMotion: "reduce" });
        await open(page, locale, theme);
        // Reveal-on-scroll content must be in its final state before axe checks contrast.
        await page.evaluate(() =>
          window.scrollTo(0, document.body.scrollHeight),
        );
        await page.waitForTimeout(300);
        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();
        expect(
          violations.map(
            (v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`,
          ),
        ).toEqual([]);
      });
    }

    test("loads with title, lang and every section, no console errors", async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));
      await open(page, locale);
      await expect(page).toHaveTitle(dict.common.meta.title);
      await expect(page.locator("html")).toHaveAttribute(
        "lang",
        locale === "en" ? "en-US" : "pt-BR",
      );
      for (const id of [
        "hero",
        "about",
        "numbers",
        "projects",
        "experience",
        "skills",
        "ai",
        "certifications",
        "contact",
      ]) {
        await expect(page.locator(`#${id}`)).toHaveCount(1);
      }
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });

    test("theme toggle switches and remembers the theme", async ({ page }) => {
      await open(page, locale, "dark");
      const html = page.locator("html");
      await page
        .getByRole("button", { name: dict.common.theme.toLight })
        .first()
        .click();
      await expect(html).toHaveAttribute("data-theme", "light");
      await page.reload();
      await expect(html).toHaveAttribute("data-theme", "light");
    });

    test("résumé download follows the page language", async ({
      page,
      request,
    }) => {
      await open(page, locale);
      const file =
        locale === "en"
          ? "alisson-zotarelli-resume-en.pdf"
          : "alisson-zotarelli-resume-pt-br.pdf";
      const links = page.getByRole("link", {
        name: dict.common.resume.download,
      });
      await expect(links).toHaveCount(2); // Hero and Contact
      for (const href of await links.evaluateAll((els) =>
        els.map((el) => el.getAttribute("href") ?? ""),
      )) {
        expect(href.endsWith(`/resume/${file}`)).toBe(true);
        const res = await request.get(new URL(href, page.url()).toString());
        expect(res.status()).toBe(200);
        expect(res.headers()["content-type"]).toContain("pdf");
      }
    });

    test("locale switch goes to the other language", async ({ page }) => {
      await open(page, locale);
      const other = locale === "pt-br" ? "en" : "pt-br";
      const menu = page.getByRole("button", { name: dict.common.nav.openMenu });
      if (await menu.isVisible()) await menu.click();
      await page
        .locator(`a[hreflang="${other === "en" ? "en-US" : "pt-BR"}"]:visible`)
        .first()
        .click();
      await expect(page).toHaveURL(new RegExp(`/${other}/`));
    });

    test("project filters and expand in place", async ({ page }) => {
      await open(page, locale);
      const projects = page.locator("#projects");
      const cards = projects.locator("li:not([hidden]) article");
      const all = await cards.count();
      const filters = projects
        .getByRole("group", { name: dict.projects.filters.label })
        .getByRole("button");
      await filters.nth(1).click();
      await expect(filters.nth(1)).toHaveAttribute("aria-pressed", "true");
      const filtered = await cards.count();
      expect(filtered).toBeGreaterThan(0);
      expect(filtered).toBeLessThanOrEqual(all);
      await filters.first().click();
      await expect(cards).toHaveCount(all);

      const expand = projects
        .getByRole("button", { name: dict.projects.expand })
        .first();
      // Read the target first: once open, the button's name changes and `expand` re-resolves.
      const details = page.locator(
        `#${await expand.getAttribute("aria-controls")}`,
      );
      await expand.click();
      await expect(
        projects.locator('button[aria-expanded="true"]'),
      ).toHaveCount(1);
      await expect(details).not.toHaveAttribute("inert");
    });

    test("copy e-mail confirms", async ({ page, context, browserName }) => {
      test.skip(
        browserName !== "chromium",
        "clipboard permission is Chromium-only",
      );
      await context.grantPermissions(["clipboard-read", "clipboard-write"]);
      await open(page, locale);
      await page
        .locator("#contact")
        .getByRole("button", { name: dict.contact.copy })
        .click();
      await expect(
        page.locator("#contact").getByText(dict.contact.copied).first(),
      ).toBeAttached();
    });

    test("reduced motion: no infinite animations running", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await open(page, locale);
      await page.waitForTimeout(800);
      const running = await page.evaluate(() =>
        document
          .getAnimations()
          .filter(
            (a) =>
              a.playState === "running" &&
              a.effect?.getTiming().iterations === Infinity,
          )
          .map((a) => (a as CSSAnimation).animationName ?? "animation"),
      );
      expect(running).toEqual([]);
    });
  });
}

test.describe("mobile menu", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("opens, traps focus, closes on Escape", async ({ page }) => {
    const dict = getDictionary("pt-br");
    await open(page, "pt-br");
    const button = page.getByRole("button", { name: dict.common.nav.openMenu });
    await button.click();
    const dialog = page.getByRole("dialog", {
      name: dict.common.nav.mainLabel,
    });
    await expect(dialog).toBeVisible();
    for (let i = 0; i < 15; i++) await page.keyboard.press("Tab");
    expect(
      await dialog.evaluate((d) => d.contains(document.activeElement)),
    ).toBe(true);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
  });
});

test("root redirects to a locale", async ({ page }) => {
  await page.goto("./");
  await expect(page).toHaveURL(/\/(pt-br|en)\/$/);
});
