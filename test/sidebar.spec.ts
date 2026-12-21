import { AxeBuilder } from "@axe-core/playwright";
import { join } from "node:path";
import type { Page } from "@playwright/test";
import type { PreviewServer } from "vite";
import { expect, test } from "./browser.js";
import { serveConsumer } from "./serve-consumer.js";

let server: PreviewServer;
let url: string;

test.beforeAll(async ({ browserName }, worker) => {
  const dir = join(worker.project.outputDir, "sidebar-" + browserName + "-" + worker.workerIndex);
  ({ server, url } = await serveConsumer(dir));
});

test.afterAll(async () => {
  await server?.close();
});

async function visit(page: Page, query = "") {
  await page.goto(url + query + "#sidebar");
  await expect(page.getByRole("heading", { name: "Rehearsal" })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  return {
    nav: page.getByRole("navigation", { name: "Studio" }),
    trigger: page.getByRole("button", { name: "Studio", exact: true }),
    drawer: page.getByRole("dialog", { name: "Studio" }),
  };
}

async function audit(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id, nodes }) => [id, nodes[0]?.target])).toEqual([]);
}

test("desktop navigation keeps native links, searchable children and named disclosures", async ({
  page,
  browserName,
}) => {
  const { nav, trigger } = await visit(page);
  await expect(trigger).toHaveCount(0);
  const songs = nav.getByRole("list", { name: "Songs" });
  const button = nav.getByRole("button", { name: "Songs" });
  const current = nav.locator('a[aria-current="page"]');
  await expect(current).toHaveText("Intro");
  await expect(current).toHaveAttribute("href", "#Intro");
  await expect(current).toHaveAttribute("data-crayon", "purple");
  await expect(nav.getByRole("link", { name: "Export" })).toHaveAttribute("data-crayon", "green");
  if (browserName === "chromium") await audit(page);
  await button.press("Enter");
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(songs).toBeHidden();
  await button.press("Space");
  await expect(songs).toBeVisible();
  await nav.getByRole("searchbox").fill("Fin");
  await expect(songs.getByRole("link")).toHaveCount(1);
  await songs.getByRole("link", { name: "Finale" }).press("Enter");
  await expect(current).toHaveText("Finale");
  await expect(page.getByRole("status")).toHaveText("Finale");
});

test("the table of contents links to headings and marks the current section", async ({ page }) => {
  await visit(page);
  const contents = page.getByRole("navigation", { name: "On this page" });
  const verse = contents.getByRole("link", { name: "Verse" });
  const chorus = contents.getByRole("link", { name: "Refrain" });
  await expect(verse).toHaveAttribute("aria-current", "location");
  await expect(chorus).toHaveAttribute("href", "#refrain");
  const indent = await chorus.evaluate((node) =>
    parseFloat(getComputedStyle(node).marginInlineStart),
  );
  expect(indent).toBeGreaterThan(0);
  await chorus.press("Enter");
  await expect(page.getByRole("heading", { name: "Refrain" })).toBeFocused();
  await expect(contents.locator('[aria-current="location"]')).toHaveText("Refrain");
  await verse.click();
  await expect(page.getByRole("heading", { name: "Verse" })).toBeFocused();
  await expect(verse).toHaveAttribute("aria-current", "location");
});

test("a mobile drawer closes on same-tab visits and preserves controlled groups", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 414, height: 700 });
  const { nav, trigger, drawer } = await visit(page);
  await expect(nav).toHaveCount(0);
  await trigger.press("Enter");
  await expect(drawer).toHaveAttribute("data-crayon", "purple");
  await expect(nav.getByRole("link", { name: "Intro" })).toBeFocused();
  const notes = nav.getByRole("button", { name: "Notes" });
  await notes.press("Enter");
  await expect(notes).toHaveAttribute("aria-expanded", "true");
  await nav.getByRole("link", { name: "Credits" }).click();
  await nav.getByRole("link", { name: "Export" }).click();
  await nav.getByRole("link", { name: "Intro" }).dispatchEvent("click", { metaKey: true });
  await expect(drawer).toBeVisible();
  if (browserName === "chromium") await audit(page);
  await nav.getByRole("link", { name: "Finale" }).click();
  await expect(drawer).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(page.getByRole("status")).toHaveText("Finale");
  await trigger.press("Space");
  await expect(nav.getByRole("link", { name: "Finale" })).toBeFocused();
  await expect(notes).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("an open drawer releases the page on resize and focus follows the navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 820 });
  const { nav, trigger, drawer } = await visit(page, "?wide");
  await trigger.press("Enter");
  const active = nav.getByRole("link", { name: "Intro" });
  await expect(active).toBeFocused();
  await page.setViewportSize({ width: 1300, height: 820 });
  await expect(drawer).toHaveCount(0);
  await expect(trigger).toHaveCount(0);
  await expect(active).toBeFocused();
  await page.getByRole("link", { name: "Refrain" }).click();
  await expect(page.getByRole("heading", { name: "Refrain" })).toBeFocused();
  await page.setViewportSize({ width: 1024, height: 820 });
  await expect(trigger).toBeVisible();
  await expect(drawer).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Refrain" })).toBeFocused();
  await page.setViewportSize({ width: 1300, height: 820 });
  await active.focus();
  await page.setViewportSize({ width: 1024, height: 820 });
  await expect(trigger).toBeFocused();
  await page.evaluate(() => {
    document.documentElement.dir = "rtl";
  });
  await trigger.press("Enter");
  await expect(drawer).toHaveAttribute("dir", "rtl");
  await expect(drawer).toHaveAttribute("data-swipe-direction", "right");
});

test("RTL and long labels fit a narrow drawer or an inline sidebar at 200% text", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const { nav, trigger, drawer } = await visit(page, "?rtl");
  const zoom = () =>
    page.evaluate(() => {
      document.documentElement.style.fontSize = "200%";
    });
  await zoom();
  await trigger.click();
  await expect(drawer).toHaveAttribute("dir", "rtl");
  await expect(drawer).toHaveAttribute("data-swipe-direction", "right");
  await expect(nav.getByRole("link", { name: "Intro" })).toBeInViewport({ ratio: 0.98 });
  const fits = () => nav.evaluate((node) => node.scrollWidth <= node.clientWidth);
  await expect.poll(fits).toBe(true);
  await nav.getByRole("link", { name: "Export" }).focus();
  await expect(nav.getByRole("link", { name: "Export" })).toBeInViewport({ ratio: 0.98 });
  await drawer.getByRole("button", { name: "Close studio" }).click();
  await expect(drawer).toBeHidden();
  await visit(page, "?inline");
  await zoom();
  await expect(trigger).toHaveCount(0);
  await expect(nav).toBeVisible();
  await expect.poll(fits).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
