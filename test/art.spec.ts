import { expect, test, visit } from "./browser.js";

test("an icon can be selected with the keyboard, recolored and copied as JSX", async ({ page }) => {
  // Capture writes inside this test page so the developer's clipboard is untouched.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        async writeText(value: string) {
          document.body.dataset.copied = value;
        },
      },
    });
  });
  const main = await visit(page, "art");
  const icons = main.getByRole("toolbar", { name: "Icons" });
  const play = icons.getByRole("button", { name: "play icon" });
  const pause = icons.getByRole("button", { name: "pause icon" });
  await play.press("ArrowRight");
  await expect(pause).toBeFocused();
  await pause.press("Enter");

  const editor = page.getByRole("dialog", { name: "pause icon" });
  const size = editor.getByRole("slider", { name: "Size in pixels" });
  await size.press("End");
  await editor.getByRole("radio", { name: "Purple" }).click();
  const source = '<Icon name="pause" color="purple" size={128} />';
  await expect(editor.locator("code")).toHaveText(source);
  const icon = editor.locator('[data-icon="pause"]');
  await expect(icon).toHaveAttribute("data-crayon", "purple");
  await expect(icon).toHaveCSS("width", "128px");
  await editor.getByRole("button", { name: "Copy JSX" }).click();
  await expect(page.locator("body")).toHaveAttribute("data-copied", source);
  await expect(editor.getByRole("button", { name: "Copied" })).toBeVisible();
  await size.press("Home");
  await expect(editor.getByRole("button", { name: "Copy JSX" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(pause).toBeFocused();
});

test("a sticker keeps its colors and the code remains readable without clipboard access", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: undefined });
  });
  const main = await visit(page, "art");
  const planet = main.getByRole("button", { name: "planet sticker" });
  await planet.click();
  const editor = page.getByRole("dialog", { name: "planet sticker" });
  await expect(editor.getByRole("radiogroup")).toHaveCount(0);
  await editor.getByRole("slider").press("ArrowLeft");
  await editor.getByRole("button", { name: "Copy JSX" }).click();
  await expect(editor.getByRole("button", { name: "Copy failed" })).toBeVisible();
  await expect(editor.locator("code")).toHaveText('<Sticker name="planet" size={76} />');
  expect(await editor.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  await editor.getByRole("button", { name: "Close" }).click();
  await expect(editor).toBeHidden();
});

test("both ends of a tall editor are reachable on a short screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 284 });
  const main = await visit(page, "art");
  await main.getByRole("button", { name: "play icon" }).click();
  const editor = page.getByRole("dialog", { name: "play icon" });
  const title = editor.getByRole("heading", { name: "play icon" });
  const close = editor.getByRole("button", { name: "Close" });
  const viewport = page.locator(".cr-viewport");
  await expect(title).toBeVisible();
  expect(await viewport.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  await close.scrollIntoViewIfNeeded();
  await expect(close).toBeInViewport({ ratio: 0.98 });
  await title.scrollIntoViewIfNeeded();
  await expect(title).toBeInViewport({ ratio: 0.98 });
  await close.click();
  await expect(editor).toBeHidden();
});
