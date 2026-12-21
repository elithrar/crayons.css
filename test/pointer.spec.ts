import type { Locator } from "@playwright/test";
import { expect, test, visit } from "./browser.js";

async function rail(slider: Locator) {
  const control = slider.locator("xpath=ancestor::*[contains(@class, 'cr-slider-control')]");
  await control.scrollIntoViewIfNeeded();
  const bounds = await control.boundingBox();
  if (!bounds) throw new Error("Slider track is not visible.");
  return bounds;
}

test("dragging horizontal and vertical slider tracks updates the visible values", async ({
  page,
}) => {
  const main = await visit(page, "controls");
  const level = main.getByRole("slider", { name: "Playback level" });
  const x = await rail(level);
  await page.mouse.move(x.x + x.width * 0.68, x.y + x.height / 2);
  await page.mouse.down();
  await page.mouse.move(x.x + x.width * 0.22, x.y + x.height / 2, { steps: 5 });
  await page.mouse.up();
  expect(Math.abs(Number(await level.getAttribute("aria-valuenow")) - 22)).toBeLessThanOrEqual(2);
  const disabled = main.getByRole("slider", { name: "Disabled" });
  const value = await disabled.getAttribute("aria-valuenow");
  const off = await rail(disabled);
  await page.mouse.click(off.x + off.width * 0.88, off.y + off.height / 2);
  await expect(disabled).toHaveAttribute("aria-valuenow", value!);

  const red = main.getByRole("slider", { name: "red" });
  const y = await rail(red);
  await page.mouse.move(y.x + y.width / 2, y.y + y.height * 0.7);
  await page.mouse.down();
  await page.mouse.move(y.x + y.width / 2, y.y + y.height * 0.2, { steps: 5 });
  await page.mouse.up();
  expect(Math.abs(Number(await red.getAttribute("aria-valuenow")) - 80)).toBeLessThanOrEqual(2);
});

test("a range keeps separate values when the handles meet", async ({ page }) => {
  const main = await visit(page, "controls");
  const start = main.getByRole("slider", { name: "Start", exact: true });
  const end = main.getByRole("slider", { name: "End", exact: true });
  const track = await rail(start);
  const y = track.y + track.height / 2;
  await page.mouse.move(track.x + track.width * 0.12, y);
  await page.mouse.down();
  await page.mouse.move(track.x + track.width * 0.66, y, { steps: 8 });
  await page.mouse.up();
  const left = Number(await start.getAttribute("aria-valuenow"));
  const right = Number(await end.getAttribute("aria-valuenow"));
  expect(left).toBeGreaterThan(50);
  expect(right - left).toBeGreaterThanOrEqual(1);
});

test("a drawer can be dismissed by dragging the grip", async ({ page }) => {
  const main = await visit(page, "dialogs");
  const launch = main.getByRole("button", { name: "Open mixer" });
  await launch.click();
  const drawer = page.getByRole("dialog", { name: "Monitor levels" });
  await expect(drawer).toBeInViewport({ ratio: 0.99 });
  const grip = await drawer.locator(".cr-drawer-grip").boundingBox();
  if (!grip) throw new Error("Drawer grip is not visible.");
  const x = grip.x + grip.width / 2;
  await page.mouse.move(x, grip.y + grip.height / 2);
  await page.mouse.down();
  await page.mouse.move(x, await page.evaluate(() => innerHeight - 7), { steps: 12 });
  await page.mouse.up();
  await expect(drawer).toBeHidden();
  await expect(launch).toBeEnabled();
});

test.describe("touch targets", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 720 } });
  test("tap to seek, change a color and open a help note on a phone", async ({ page }) => {
    const main = await visit(page);
    await page.getByRole("radio", { name: "Teal", exact: true }).tap();
    await expect(main.getByRole("button", { name: "Songs" })).toHaveAttribute(
      "data-crayon",
      "teal",
    );
    const seek = main.getByRole("slider", { name: "Seek" });
    await expect(seek).toBeEnabled();
    const track = await rail(seek);
    await page.touchscreen.tap(track.x + track.width * 0.5, track.y + track.height / 2);
    await expect
      .poll(async () => Number(await seek.getAttribute("aria-valuenow")))
      .toBeGreaterThan(6);
    await main.getByRole("button", { name: "Button sizes" }).tap();
    const help = page.getByRole("dialog", { name: "Button sizes" });
    await expect(help).toBeVisible();
    await help.getByRole("button", { name: "Close help" }).tap();
    await expect(help).toBeHidden();
  });
});
