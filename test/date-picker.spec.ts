import { join } from "node:path";
import type { Page } from "@playwright/test";
import type { PreviewServer } from "vite";
import { expect, test } from "./browser.js";
import { serveConsumer } from "./serve-consumer.js";

let server: PreviewServer;
let url: string;

test.beforeAll(async ({ browserName }, worker) => {
  const dir = join(worker.project.outputDir, "calendar-" + browserName + "-" + worker.workerIndex);
  ({ server, url } = await serveConsumer(dir));
});

test.afterAll(async () => {
  await server?.close();
});

async function visit(page: Page, search = "") {
  await page.goto(url + search + "#date-picker");
  const trigger = page.getByRole("button", { name: /^Show date/ });
  await expect(trigger).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  return trigger;
}

function submitted(page: Page, id = "shows") {
  return page
    .locator("form#" + id)
    .evaluate((form: HTMLFormElement) => Object.fromEntries(new FormData(form)));
}

test("the grid roves by day, week, month and year without changing the value until commit", async ({
  page,
  browserName,
}) => {
  const trigger = await visit(page);
  await trigger.press("Enter");
  const calendar = page.getByRole("dialog", { name: "Show date" });
  const grid = calendar.getByRole("grid");
  await expect(calendar).toHaveAttribute("data-crayon", "purple");
  await expect(grid).toHaveAccessibleName("February 2024");
  await expect(grid.getByRole("columnheader").first()).toHaveAccessibleName("Sunday");
  const selected = grid.getByRole("gridcell", { selected: true });
  await expect(selected.getByRole("button")).toBeFocused();
  await expect(grid.locator('button[tabindex="0"]')).toHaveCount(1);
  for (const [key, target] of [
    ["Shift+PageUp", "February 28, 2023"],
    ["Shift+PageDown", "February 28, 2024"],
    ["ArrowRight", "February 29, 2024"],
    ["ArrowRight", "March 1, 2024"],
    ["Home", "February 25, 2024"],
    ["End", "March 2, 2024"],
    ["PageUp", "February 2, 2024"],
    ["ArrowUp", "January 26, 2024"],
    ["ArrowDown", "February 2, 2024"],
    ["ArrowLeft", "February 1, 2024"],
  ] as const) {
    await page.keyboard.press(key);
    await expect(grid.getByRole("button", { name: target })).toBeFocused();
  }
  expect(await submitted(page)).toEqual({ show: "2024-02-29" });
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.press("Space");
  await expect(selected.getByRole("button")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAccessibleName("Show date Mar 1, 2024");
  expect(await submitted(page)).toEqual({ show: "2024-03-01" });
  if (browserName === "chromium") {
    await page.emulateMedia({ forcedColors: "active" });
    await trigger.press("Enter");
    const day = selected.getByRole("button");
    await expect(day).toBeFocused();
    expect(await day.evaluate((node) => getComputedStyle(node, "::before").display)).toBe("none");
  }
});

test("month buttons and keyboard movement respect inclusive limits", async ({ page }) => {
  const trigger = await visit(page, "?date=2024-01-31&min=2024-01-30&max=2024-03-01");
  await trigger.click();
  const dialog = page.getByRole("dialog");
  const next = dialog.getByRole("button", { name: "Next month" });
  const previous = dialog.getByRole("button", { name: "Previous month" });
  await expect(previous).toBeDisabled();
  await expect(dialog.getByRole("button", { name: "January 29, 2024" })).toBeDisabled();
  await page.keyboard.press("PageDown");
  await expect(dialog.getByRole("button", { name: "February 29, 2024" })).toBeFocused();
  await next.click();
  const last = dialog.getByRole("button", { name: "March 1, 2024" });
  await expect(last).toBeFocused();
  await expect(next).toBeDisabled();
  await expect(dialog.getByRole("button", { name: "March 2, 2024" })).toBeDisabled();
  await page.keyboard.press("ArrowRight");
  await expect(last).toBeFocused();
  await page.keyboard.press("Shift+PageUp");
  const first = dialog.getByRole("button", { name: "January 30, 2024" });
  await expect(first).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(first).toBeFocused();
  await first.click();
  await expect(trigger).toHaveText("Jan 30, 2024");
  expect(await submitted(page)).toEqual({ show: "2024-01-30" });
});

test("Tab reaches every action once and Escape restores the triggering button", async ({
  page,
}) => {
  const trigger = await visit(page);
  await trigger.press("Enter");
  const dialog = page.getByRole("dialog");
  const selected = dialog.getByRole("gridcell", { selected: true }).getByRole("button");
  await expect(selected).toBeFocused();
  for (const name of ["Clear", "Today", "Close calendar", "Previous month", "Next month"]) {
    await page.keyboard.press("Tab");
    await expect(dialog.getByRole("button", { name })).toBeFocused();
  }
  await page.keyboard.press("Tab");
  await expect(selected).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("a server error clears on edit and Form submits the same dates as FormData", async ({
  page,
}) => {
  const trigger = await visit(page, "?invalid");
  await expect(trigger).toHaveAccessibleDescription("Stage unavailable");
  await expect(trigger).toHaveAttribute("aria-invalid", "true");
  await trigger.click();
  await page.getByRole("button", { name: "March 1, 2024" }).click();
  await expect(trigger).not.toHaveAttribute("aria-invalid", "true");
  await expect(trigger).toHaveAccessibleDescription("");
  await page.getByRole("button", { name: "Save show" }).click();
  expect(await submitted(page)).toEqual({ show: "2024-03-01" });
  await expect(page.getByRole("status", { name: "Submitted" })).toHaveText(
    JSON.stringify(await submitted(page)),
  );
});

test("new bounds and a controlled date arriving while open move focus to the new day", async ({
  page,
}) => {
  const trigger = await visit(page);
  const dialog = page.getByRole("dialog");
  await trigger.press("Enter");
  await expect(dialog.getByRole("button", { name: "February 29, 2024" })).toBeFocused();
  // Simulate an app update without moving the pointer or focus out of the popover.
  const update = (name: string) =>
    page.getByText(name, { exact: true }).evaluate((element: HTMLElement) => element.click());
  await update("Limit dates");
  await expect(dialog.getByRole("button", { name: "June 21, 2024" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await page.getByRole("button", { name: /^Encore/ }).press("Enter");
  const day = dialog.getByRole("gridcell", { selected: true }).getByRole("button");
  await expect(day).toBeFocused();
  const originalMonth = await dialog.getByRole("heading").innerText();
  await page.keyboard.press("PageDown");
  await update("Reschedule");
  await expect(dialog.getByRole("heading")).not.toHaveText(originalMonth);
  await expect(day).toBeFocused();
  await update("Reschedule");
  await expect(dialog.getByRole("heading")).toHaveText(originalMonth);
  await expect(day).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: /^Read back/ })).toHaveText("Feb 29, 2024");
});

test("clearing, cancelling reset, disabled fieldsets and a successful form reset", async ({
  page,
}) => {
  const trigger = await visit(page);
  await expect(page.getByRole("button", { name: /^Last concert/ })).toBeDisabled();
  await trigger.click();
  await page.getByRole("button", { name: "Clear" }).click();
  await expect(trigger).toHaveText("Choose a date");
  expect(await submitted(page)).toEqual({ show: "" });
  const lock = page.getByRole("button", { name: "Lock reset" });
  const reset = page.getByRole("button", { name: "Reset show" });
  await lock.click();
  await reset.click();
  expect(await submitted(page)).toEqual({ show: "" });
  await lock.click();
  await reset.click();
  await expect(trigger).toHaveText("Feb 29, 2024");
  expect(await submitted(page)).toEqual({ show: "2024-02-29" });
  await expect(page.getByRole("status", { name: "Changes" })).toHaveText("1");
  const disabled = await visit(page, "?disabled");
  await expect(disabled).toBeDisabled();
  expect(await submitted(page)).toEqual({});
});

test("translated dates, Monday-first weeks and an external form cross the year boundary", async ({
  page,
}) => {
  await visit(page);
  const trigger = page.getByRole("button", { name: /^Répétition/ });
  await trigger.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Répétition" });
  await expect(dialog).toHaveAttribute("lang", "fr");
  await expect(dialog.getByRole("columnheader").first()).toHaveAccessibleName("lundi");
  await expect(dialog.getByRole("button", { name: "Mois suivant" })).toBeEnabled();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("grid")).toHaveAccessibleName("janvier 2025");
  await page.keyboard.press("Space");
  await expect(trigger).toBeFocused();
  expect(await submitted(page, "studio")).toEqual({ rehearsal: "2025-01-01" });
  await trigger.click();
  await dialog.getByRole("button", { name: "Effacer" }).click();
  await expect(trigger).toHaveText("Choisir une date");
  await page.getByRole("button", { name: "Reset studio" }).click();
  await expect(trigger).toContainText("2024");
  expect(await submitted(page, "studio")).toEqual({ rehearsal: "2024-12-31" });
});

test("controlled updates share the ISO day and reverse horizontal movement in RTL", async ({
  page,
}) => {
  await visit(page);
  const trigger = page.getByRole("button", { name: /^Encore/ });
  const copy = page.getByRole("button", { name: /^Read back/ });
  await trigger.press("Enter");
  const popup = page.getByRole("dialog");
  await expect(popup).toHaveAttribute("dir", "rtl");
  const day = popup.getByRole("grid").locator('button[tabindex="0"]');
  await expect(day).toBeFocused();
  const x = () => day.evaluate((node) => node.getBoundingClientRect().left);
  const start = await x();
  await page.keyboard.press("ArrowRight");
  await expect.poll(x).toBeGreaterThan(start);
  await page.keyboard.press("Enter");
  await expect(copy).toHaveText("Feb 28, 2024");
  await copy.click();
  await expect(day).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Enter");
  await expect(copy).toBeFocused();
  await expect(copy).toHaveText("Feb 28, 2024");
  await trigger.click();
  await popup.getByRole("button", { name: "Clear" }).click();
  await expect(copy).toHaveText("Choose a date");
});

test("a small, short window keeps the active day and all actions reachable at 200% text", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 390 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const trigger = await visit(page, "?date=2024-09-30");
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  await trigger.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("button", { name: "September 30, 2024" })).toBeFocused();
  await expect(dialog.locator("button:focus")).toBeInViewport({ ratio: 0.98 });
  expect(await dialog.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true);
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("button", { name: "October 1, 2024" })).toBeInViewport({
    ratio: 0.98,
  });
  await dialog.getByRole("button", { name: "Previous month" }).click();
  await dialog.getByRole("button", { name: "Close calendar" }).click();
  await expect(dialog).toBeHidden();
  await expect(trigger).toHaveText("Sep 30, 2024");
});

test.describe("west of UTC near a daylight saving change", () => {
  test.use({ timezoneId: "America/Los_Angeles" });

  test("an open calendar updates Today at local midnight without moving the cursor", async ({
    page,
  }) => {
    await page.clock.install({ time: new Date("2024-03-10T07:59:00Z") });
    const trigger = await visit(page, "?date=2024-03-19&min=2024-03-10");
    await trigger.press("Enter");
    const dialog = page.getByRole("dialog");
    const today = dialog.getByRole("button", { name: "Today" });
    const marker = dialog.locator('[aria-current="date"]');
    await expect(marker).toHaveText("9");
    await expect(today).toBeDisabled();
    await page.clock.fastForward(61_000);
    await expect(marker).toHaveText("10");
    await expect(today).toBeEnabled();
    await expect(dialog.getByRole("button", { name: "March 19, 2024" })).toBeFocused();
    await today.click();
    await expect(trigger).toHaveText("Mar 10, 2024");
  });

  test("Today uses the local day and keyboard steps span the clock change", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2024-03-10T07:30:00Z"));
    const trigger = await visit(page, "?date=");
    await trigger.press("Enter");
    const dialog = page.getByRole("dialog");
    const now = dialog.getByRole("button", { name: "March 9, 2024" });
    await expect(now).toBeFocused();
    await expect(now).toHaveAttribute("aria-current", "date");
    await dialog.getByRole("button", { name: "Today" }).click();
    await expect(trigger).toHaveText("Mar 9, 2024");
    await trigger.press("Enter");
    await expect(now).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Enter");
    await expect(trigger).toHaveText("Mar 11, 2024");
    expect(await submitted(page)).toEqual({ show: "2024-03-11" });
  });
});
