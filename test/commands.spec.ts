import { expect, test, visit, visitExample } from "./browser.js";

test("an action can be picked by keyword, pointer or arrow keys and Escape cancels", async ({
  page,
}) => {
  const demo = await visitExample(page, "CommandPalette");
  const open = demo.getByRole("button", { name: "Choose a cue" });
  const popup = page.getByRole("dialog", { name: "Cue the band" });
  const field = popup.getByRole("combobox", { name: "Find a cue" });
  const output = demo.locator("output");
  await open.click();
  await expect(field).toBeFocused();
  await field.fill("silence");
  await expect(popup.getByText("No commands found.")).toBeVisible();
  await field.press("Enter");
  await expect(popup).toBeVisible();
  await field.fill("hand");
  await expect(popup.getByRole("option")).toHaveText(["Clap twice"]);
  await field.press("Enter");
  await expect(popup).toBeHidden();
  await expect(output).toHaveText("Clap twice");
  await expect(open).toBeFocused();
  await open.press("Enter");
  await expect(field).toBeFocused();
  await expect(field).toHaveValue("");
  await expect(popup.getByRole("option", { name: "Take a solo" })).toBeDisabled();
  // Disabled commands stay discoverable to keyboard and screen reader users.
  await field.press("ArrowDown");
  await expect(popup.getByRole("option", { name: "Take a solo" })).toHaveAttribute(
    "data-highlighted",
    "",
  );
  await field.press("Enter");
  await expect(popup).toBeVisible();
  await expect(output).toHaveText("Clap twice");
  await field.press("ArrowDown");
  await field.press("Enter");
  await expect(popup).toBeHidden();
  await expect(output).toHaveText("More cowbell");
  await open.click();
  await field.fill("clap");
  await field.press("Escape");
  await expect(popup).toBeHidden();
  await expect(output).toHaveText("More cowbell");
  await open.click();
  await popup.getByRole("option", { name: "Clap twice" }).click();
  await expect(output).toHaveText("Clap twice");
});

test("gallery shortcuts and the Components menu search all routes in the picked crayon", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await visit(page);
  await page.getByRole("radio", { name: "Purple" }).click();
  await page.getByRole("button", { name: "Components", exact: true }).click();
  await page.getByRole("menuitem", { name: "Jump to" }).click();
  const dialog = page.getByRole("dialog", { name: "Jump to a component" });
  const search = dialog.getByRole("combobox");
  await expect(search).toBeFocused();
  await expect(dialog).toHaveAttribute("data-crayon", "purple");
  await expect(dialog).toBeInViewport({ ratio: 0.98 });
  await search.fill("sketch in");
  await expect(dialog.getByRole("option")).toHaveCount(8);
  await search.fill("music play");
  await expect(dialog.getByRole("option")).toHaveCount(1);
  await search.press("Enter");
  await expect(page).toHaveURL(/\/components\/audio-player\/$/);
  await expect(page.locator(".ref-demo .cr-play")).toHaveAttribute("data-crayon", "purple");
  await page.keyboard.press("Control+k");
  await expect(search).toBeFocused();
  await search.fill("day calendar");
  await search.press("Enter");
  await expect(page).toHaveURL(/\/components\/date-picker\/$/);
  await expect(dialog).toBeHidden();
  await page.keyboard.press("Meta+k");
  await expect(search).toBeFocused();
  await search.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/\/components\/date-picker\/$/);
});
