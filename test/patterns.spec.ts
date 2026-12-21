import { expect, test, visitExample } from "./browser.js";

test("a banner, empty collection and collapsible section respond in place", async ({ page }) => {
  const demo = await visitExample(page, "Banner");
  const button = (name: string) => demo.getByRole("button", { name, exact: true });
  await button("Save").click();
  await expect(demo).toContainText("Take 3 saved");
  await expect(demo.locator(".cr-banner")).toHaveAttribute("data-crayon", "green");
  await button("Dismiss").click();
  await button("Show notice").click();
  await expect(demo).toContainText("Take 3 saved");
  await visitExample(page, "Empty");
  await button("Save Pocket Parade").click();
  await expect(demo.getByRole("heading")).toHaveCount(0);
  await button("Remove favorite").click();
  await expect(demo.getByRole("heading")).toHaveText("No favorites yet");
  await visitExample(page, "Collapsible");
  const more = button("One more song?");
  await more.press("Space");
  await expect(more).toHaveAttribute("aria-expanded", "true");
  await expect(demo.getByText("Kitchen Disco")).toBeVisible();
  await more.press("Enter");
  await expect(demo.getByText("Kitchen Disco")).toBeHidden();
});

test("the two clipboard layouts copy the displayed value and announce the outcome", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        async writeText(value: string) {
          if (document.body.dataset.copied === value) throw new Error("Denied");
          document.body.dataset.copied = value;
        },
      },
    });
  });
  const demo = await visitExample(page, "ClipboardText");
  const layouts = demo.locator(".cr-clipboard");
  await expect(layouts).toHaveCount(2);
  for (const item of await layouts.all()) {
    const text = (await item.locator("code").textContent())!;
    const copy = item.getByRole("button");
    await copy.click();
    await expect(page.locator("body")).toHaveAttribute("data-copied", text);
    await expect(copy).toHaveAccessibleName("Copied");
    await copy.click();
    await expect(copy).toHaveAccessibleName("Copy failed");
    await expect(item.locator("code")).toHaveText(text);
  }
});

test("the card and parallel paths adapt to their container", async ({ page }) => {
  const demo = await visitExample(page, "LayerCard");
  await demo.getByRole("button", { name: "Flip tape" }).click();
  await expect(demo).toContainText("Side B");
  await visitExample(page, "Grid");
  const positions = () =>
    demo
      .locator(".cr-card")
      .evaluateAll(
        (items) => new Set(items.map((item) => Math.round(item.getBoundingClientRect().x))).size,
      );
  await expect.poll(positions).toBe(3);
  await page.setViewportSize({ width: 320, height: 568 });
  await expect.poll(positions).toBe(1);
  await visitExample(page, "Flow");
  const group = demo.getByRole("group", { name: "Record together" });
  const paths = group.getByRole("list");
  await expect(paths).toHaveCount(2);
  await expect(paths.first().getByRole("listitem")).toHaveText(["Sing", "Harmonize"]);
  const sameRow = () =>
    paths.evaluateAll(
      (items) => new Set(items.map((el) => Math.round(el.getBoundingClientRect().y))).size === 1,
    );
  await expect.poll(sameRow).toBe(false);
  await page.setViewportSize({ width: 1200, height: 800 });
  await expect.poll(sameRow).toBe(true);
});

test("long dialogs keep actions in reach and distinguish cancel from save", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 480 });
  const demo = await visitExample(page, "LayerDialog");
  const edit = demo.getByRole("button");
  await edit.click();
  const dialog = page.getByRole("dialog", { name: "Edit mix" });
  const body = dialog.getByRole("region", { name: "Edit mix" });
  const save = dialog.getByRole("button", { name: "Save mix" });
  const cancel = dialog.getByRole("button", { name: "Cancel" });
  const last = dialog.getByRole("checkbox", { name: "Trumpet" });
  await expect(body).toBeVisible();
  await expect(save).toBeInViewport({ ratio: 0.98 });
  await expect(last).not.toBeInViewport();
  await last.check();
  await expect(dialog.getByRole("heading")).toBeInViewport({ ratio: 0.98 });
  await expect(save).toBeInViewport({ ratio: 0.98 });
  await expect.poll(() => body.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
  await cancel.click();
  await expect(dialog).toBeHidden();
  await expect(edit).toContainText("2 on");
  await edit.press("Enter");
  await expect(last).not.toBeChecked();
  await last.check();
  await save.click();
  await expect(edit).toContainText("3 on");
  await expect(edit).toBeFocused();
});
