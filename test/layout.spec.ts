import { AxeBuilder } from "@axe-core/playwright";
import { expect, test, visit } from "./browser.js";
import type { Page } from "@playwright/test";

async function checkAxe(page: Page, selector?: string) {
  const audit = new AxeBuilder({ page });
  if (selector) audit.include(selector);
  const { violations } = await audit.analyze();
  expect(
    violations.map(({ id, nodes }) => ({
      id,
      nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
    })),
  ).toEqual([]);
}

test("every example fits phones, tablets and desktops", async ({ page, browserName }) => {
  test.setTimeout(120_000);
  const routes = [
    "sampler",
    "catalog",
    "buttons",
    "forms",
    "controls",
    "menus",
    "dialogs",
    "feedback",
    "navigation",
    "content",
    "palette",
    "art",
    "player",
    "studio",
    "install",
  ];
  for (const route of routes) {
    await test.step(route, async () => {
      const main = await visit(page, route);
      await expect(main).not.toBeEmpty();
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      if (browserName === "chromium") await checkAxe(page);
      for (const width of [320, 390, 760, 1024, 1280]) {
        await page.setViewportSize({ width, height: 820 });
        const widthUsed = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(widthUsed, route + " at " + width + "px").toBeLessThanOrEqual(width);
      }
    });
  }
});

test("the component menu opens a guide with copyable source at phone width", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 660 });
  await visit(page);
  await page.getByRole("button", { name: "Components", exact: true }).click();
  await page.getByRole("menuitem", { name: "Fields" }).click();
  await expect(page).toHaveURL(/#forms$/);
  await expect(page.getByRole("menu")).toBeHidden();
  await expect(page.getByRole("heading", { name: "Fields", level: 1 })).toBeVisible();
  await page.getByRole("button", { name: "View code" }).click();
  await expect(page.locator("pre code")).toContainText('from "crayons.css"');
  await expect(page.locator("summary")).toBeFocused();
  await expect(page.getByRole("button", { name: "Copy", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Back to the sampler" }).click();
  await expect(page.getByRole("heading", { name: "Crayons component sampler" })).toBeAttached();
});

test("dialogs and menus expose their names, and popup content stays inside a small screen", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const main = await visit(page);
  await main.getByRole("button", { name: "How to play" }).click();
  const dialog = page.getByRole("dialog", { name: "Try the crayons" });
  await expect(dialog).toBeVisible();
  if (browserName === "chromium") await checkAxe(page);
  await dialog.getByRole("button", { name: "Got it!" }).click();
  await expect(dialog).not.toBeVisible();
  await page.getByRole("button", { name: "Components", exact: true }).click();
  const popup = page.getByRole("menu", { name: "Components" });
  await expect(popup).toBeVisible();
  // Audit the settled colors of the keyboard hint, after the menu fades in.
  await expect(popup).toHaveCSS("opacity", "1");
  await expect
    .poll(async () => {
      const rect = await popup.boundingBox();
      return Boolean(
        rect &&
        rect.x >= 0 &&
        rect.x + rect.width <= 320 &&
        rect.y >= 0 &&
        rect.y + rect.height <= 568,
      );
    })
    .toBe(true);
  if (browserName === "chromium") await checkAxe(page);
  await page.keyboard.press("Escape");
  await expect(popup).toBeHidden();
});

test("reduced motion keeps controls usable without rotating or sweeping", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const main = await visit(page, "feedback");
  await main.getByRole("button", { name: "Mute track" }).hover();
  const moving = await main.evaluate((element) =>
    [...element.getAnimations({ subtree: true })].map((effect) => effect.playState),
  );
  expect(moving).toEqual([]);
  await main.getByRole("button", { name: "Mute track", exact: true }).click();
  await expect(page.getByRole("button", { name: "Undo", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Dismiss" }).click();
  await expect(page.getByRole("button", { name: "Undo", exact: true })).toBeHidden();
});

test("the palette and transport shortcuts stay together around layout breakpoints", async ({
  page,
}) => {
  await visit(page);
  const swatches = page.getByRole("radiogroup", { name: "Crayon color" }).getByRole("radio");
  const shortcuts = page.locator(".sample-shortcuts button");
  for (const width of [320, 660, 661, 980, 981, 1025, 1151, 1190, 1210, 1241, 1280, 1536]) {
    await page.setViewportSize({ width, height: 810 });
    const rows = await swatches.evaluateAll(
      (items) => new Set(items.map((e) => e.getBoundingClientRect().bottom)).size,
    );
    expect(rows, width + "px").toEqual(1);
    const spread = await shortcuts.evaluateAll((items) => {
      const centers = items.map((item) => {
        const { top, height } = item.getBoundingClientRect();
        return top + height / 2;
      });
      return Math.max(...centers) - Math.min(...centers);
    });
    expect(spread, width + "px").toBeLessThan(1);
  }
});

test("a dropdown fits inside the screen when the text is twice its usual size", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 320, height: 490 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, "menus");
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  for (const [name, after] of [
    ["Components", "View code"],
    ["Songs", "Volume"],
  ] as const) {
    const trigger = page.getByRole("button", { name, exact: true });
    await trigger.press("ArrowDown");
    const menu = page.getByRole("menu", { name, exact: true });
    await expect(menu).toBeInViewport({ ratio: 0.99 });
    expect(await menu.evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0);
    // Check the expanded menu itself. Outside it Base UI inserts hidden focus
    // guards. Exercise both paths through them with actual Tab presses.
    if (browserName === "chromium") await checkAxe(page, '[role="menu"]');
    for (const key of ["Shift+Tab", "Tab"]) {
      if (key === "Tab") await trigger.press("ArrowDown");
      await expect(menu.getByRole("menuitem").first()).toBeFocused();
      await page.keyboard.press(key);
      await expect(menu).toBeHidden();
      await expect(
        key === "Tab" ? page.getByRole("button", { name: after, exact: true }) : trigger,
      ).toBeFocused();
    }
  }
});

test("pagination keeps comfortable targets on one line even with two gaps", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const main = await visit(page, "navigation");
  const pages = main.getByRole("navigation", { name: "Pagination" });
  for (const width of [1280, 320]) {
    await page.setViewportSize({ width, height: 820 });
    const next = pages.getByRole("button", { name: "Next page" });
    await next.click();
    await expect(pages.locator('[aria-hidden="true"]').filter({ hasText: "…" })).toHaveCount(2);
    const sizes = await pages.getByRole("button").evaluateAll((buttons) => {
      const boxes = buttons.map((button) => button.getBoundingClientRect());
      return {
        rows: new Set(boxes.map((box) => Math.round(box.y))).size,
        min: Math.min(...boxes.map((box) => Math.min(box.width, box.height))),
      };
    });
    expect(sizes.rows).toBe(1);
    expect(sizes.min).toBeGreaterThanOrEqual(32);
  }
});

test("the volume label and percentage fit above the controls at twice the text size", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const main = await visit(page);
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  await main.getByRole("button", { name: "Volume" }).click();
  const volume = page.getByRole("dialog", { name: "Volume" });
  const slider = volume.getByRole("slider", { name: "Volume" });
  await expect(slider).toBeFocused();
  for (const text of ["Volume", "100%"]) {
    const label = volume.getByText(text, { exact: true });
    await expect(label).toBeInViewport({ ratio: 0.99 });
    const lines = await label.evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return range.getClientRects().length;
    });
    expect(lines, text).toBe(1);
  }
  await slider.press("ArrowLeft");
  await expect(volume.getByText("99%", { exact: true })).toBeVisible();
  const mute = volume.getByRole("button", { name: "Mute" });
  await expect(mute).toBeInViewport({ ratio: 0.99 });
  await mute.click();
  await expect(mute).toHaveAttribute("aria-pressed", "true");
});

test("double-size text reflows sampler controls and keeps long headings inside the page", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of ["sampler", "forms", "dialogs", "player", "install", "catalog"]) {
    await visit(page, route);
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "200%";
    });
    for (const width of [320, 1024]) {
      await page.setViewportSize({ width, height: 800 });
      const result = await page.evaluate(() => {
        const root = document.documentElement;
        const rows = (selector: string) =>
          new Set(
            [...document.querySelectorAll(selector)].map((element) =>
              Math.round(element.getBoundingClientRect().bottom),
            ),
          ).size;
        return {
          overflow: root.scrollWidth - root.clientWidth,
          crayons: rows('.book-palette [role="radio"]'),
          actions: rows(".cr-transport > button:not(.cr-play)"),
        };
      });
      expect(result, route + " at " + width).toEqual({
        overflow: 0,
        crayons: 1,
        actions: route === "sampler" || route === "player" ? 1 : 0,
      });
    }
  }
});

test("a drawer keeps its heading and close button reachable in a short window", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 320, height: 340 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const main = await visit(page, "dialogs");
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "150%";
  });
  await main.getByRole("button", { name: "Open mixer" }).click();
  const drawer = page.getByRole("dialog", { name: "Monitor levels" });
  await expect(drawer.getByRole("heading")).toBeInViewport({ ratio: 0.98 });
  const content = drawer.locator(".cr-drawer-content");
  await expect
    .poll(() => content.evaluate((element) => element.scrollWidth - element.clientWidth))
    .toBe(0);
  if (browserName === "chromium") await checkAxe(page);
  const done = drawer.getByRole("button", { name: "Done" });
  await done.scrollIntoViewIfNeeded();
  await expect(done).toBeInViewport({ ratio: 0.98 });
  await done.click();
  await expect(drawer).toBeHidden();
});

test("system colors keep the track name, button glyphs and range handles distinct", async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== "chromium", "Chromium provides forced-colors emulation.");
  await page.emulateMedia({ forcedColors: "active", colorScheme: "dark" });
  const main = await visit(page);
  const title = main.locator(".cr-track-title .cr-highlight");
  const play = main.getByRole("button", { name: "Play", exact: true });
  const thumb = main.locator(".cr-player .cr-slider-thumb");
  const foreground = await title.evaluate((el) => getComputedStyle(el).color);
  await expect(title).not.toHaveCSS("background-color", foreground);
  const icon = play.locator(".cr-icon");
  const iconColor = await icon.evaluate((el) => getComputedStyle(el).color);
  await expect(play).not.toHaveCSS("background-color", iconColor);
  await expect(play).toHaveCSS("background-image", "none");
  await expect(thumb).toHaveCSS("border-top-width", "2px");
  await expect(main.getByRole("radio", { name: "Medium", exact: true })).toBeChecked();
  const fields = await visit(page, "forms");
  const lineup = fields.getByRole("combobox", { name: "Band lineup" });
  await lineup.press("ArrowDown");
  await expect(fields.locator(".cr-chips")).toHaveCSS("background-image", "none");
  await expect(fields.locator(".cr-chips")).toHaveCSS("outline-style", "dashed");
  await expect(lineup).toHaveCSS("outline-style", "none");
});
