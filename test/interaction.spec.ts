import { expect, test, visit } from "./browser.js";

test("the score buttons undo whole actions and stop at zero", async ({ page }) => {
  const main = await visit(page, "buttons");
  const undo = main.getByRole("button", { name: "Undo" });
  const score = main.getByRole("status", { name: "Score" });
  await expect(undo).toBeDisabled();
  for (const name of ["Add one", "+5", "+10"]) {
    await main.getByRole("button", { name, exact: true }).click();
  }
  await expect(score).toHaveText("16 points");
  await undo.click();
  await expect(score).toHaveText("6 points");
  await undo.click();
  await expect(score).toHaveText("1 point");
  await main.getByRole("button", { name: "Reset" }).click();
  await expect(undo).toBeDisabled();
  await expect(score).toHaveText("0 points");
});

test("a color choice reaches the trigger and its portal, and keyboard focus returns", async ({
  page,
}) => {
  const main = await visit(page);
  const picker = page.getByRole("radiogroup", { name: "Crayon color" });
  await picker.getByRole("radio", { name: "Pink" }).click();
  await page.keyboard.press("ArrowRight");
  await expect(picker.getByRole("radio", { name: "Purple" })).toHaveAttribute(
    "aria-checked",
    "true",
  );

  const trigger = main.getByRole("button", { name: "Songs", exact: true });
  await expect(trigger).toHaveAttribute("data-crayon", "purple");
  await trigger.press("ArrowDown");
  const menu = page.getByRole("menu");
  await expect(menu).toHaveAttribute("data-crayon", "purple");
  await expect(menu.getByRole("menuitem").first()).toBeFocused();
  await page.keyboard.press("End");
  const favorite = menu.getByRole("menuitemcheckbox", { name: "Favorite" });
  await expect(favorite).toBeFocused();
  await page.keyboard.press("Space");
  await expect(favorite).toHaveAttribute("aria-checked", "true");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(main.getByRole("button", { name: "Favorite" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("menu submenus, options, tooltip, popover and help work from the keyboard", async ({
  page,
}) => {
  const main = await visit(page, "menus");
  await main.getByRole("button", { name: "Songs" }).press("Enter");
  await page.getByRole("menuitem", { name: "Speed" }).focus();
  await page.keyboard.press("ArrowRight");
  const fast = page.getByRole("menuitemradio", { name: "Fast" });
  await expect(fast).toBeVisible();
  await fast.press("Enter");
  await expect(main.getByRole("status").filter({ hasText: "Pocket Parade" })).toContainText("Fast");

  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toHaveCount(0);
  const repeat = main.getByRole("button", { name: "Repeat" });
  await repeat.focus();
  await expect(page.getByRole("tooltip")).toHaveText("Repeat this track");
  await expect(repeat).toHaveAccessibleDescription("Repeat this track");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("tooltip")).toBeHidden();
  const volume = main.getByRole("button", { name: "Volume" });
  await volume.press("Enter");
  const panel = page.getByRole("dialog", { name: "Monitor mix" });
  await expect(panel).toBeVisible();
  await panel.getByRole("slider").press("ArrowRight");
  await panel.getByRole("button", { name: "Done" }).press("Enter");
  await expect(volume).toBeFocused();
  await expect(main.getByRole("status").filter({ hasText: "Level" })).toContainText("61");
  await main.getByRole("button", { name: "What is a monitor mix?" }).press("Enter");
  await expect(page.getByRole("dialog")).toContainText("headphones");
  await page.getByRole("button", { name: "Close help" }).press("Enter");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("a field labels its textarea, validates input, and submits a named value", async ({
  page,
}) => {
  const main = await visit(page, "forms");
  const name = main.getByRole("textbox", { name: "Band name" });
  await expect(name).toHaveAccessibleDescription("At least three letters.");
  await name.fill("Hi");
  await main.getByRole("button", { name: "Check name" }).click();
  await expect(main.getByText("Try a longer band name.", { exact: true })).toBeVisible();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await name.fill("The Felt Tips");
  await name.press("Enter");
  await expect(main.getByRole("status")).toContainText("Ready to record The Felt Tips");
  await expect(main.getByText("Try a longer band name.", { exact: true })).toBeHidden();
  await main.getByRole("button", { name: "Reset" }).click();
  await expect(name).toHaveValue("");
  await expect(main.getByRole("status")).toBeEmpty();
  await expect(name).not.toHaveAttribute("aria-invalid", "true");
  const notes = main.getByRole("textbox", { name: "Sleeve notes" });
  await notes.fill("Bass\nGuitar");
  await expect(notes).toHaveValue("Bass\nGuitar");
  await main.getByRole("button", { name: "Increase" }).click();
  await expect(main.getByLabel("Tempo", { exact: true })).toHaveValue("115");
});

test("a select honors keyboard selection and a combobox filters and recovers", async ({ page }) => {
  const main = await visit(page, "forms");
  const select = main.getByRole("combobox", { name: "Audio format" });
  await select.press("Enter");
  await expect(page.getByRole("option", { name: "FLAC" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("option", { name: "FLAC" })).toBeFocused();
  await page.keyboard.press("End");
  await expect(page.getByRole("option", { name: "MP3" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(select).toContainText("MP3");
  await expect(select).toBeFocused();
  const input = main.getByRole("combobox", { name: "Instrument" });
  await input.fill("nonsense");
  await expect(
    page.getByRole("status").filter({ hasText: "No matching instruments." }),
  ).toBeVisible();
  await input.fill("pian");
  await expect(page.getByRole("option")).toHaveCount(1);
  await input.press("ArrowDown");
  await input.press("Enter");
  await expect(input).toHaveValue("Piano");
});

test("an input group keeps field labels and the file picker reports the selected name", async ({
  page,
}) => {
  const main = await visit(page, "forms");
  const file = main.getByRole("textbox", { name: "Mix filename" });
  const clear = main.getByRole("button", { name: "Clear filename" });
  await expect(file).toHaveAccessibleDescription("The .wav extension is added for you.");
  await expect(file).toHaveValue("First take");
  await clear.press("Enter");
  await expect(file).toBeFocused();
  await expect(file).toHaveValue("");
  await expect(clear).toBeDisabled();
  await file.fill("Night mix");
  await expect(clear).toBeEnabled();
  const picker = main.getByLabel("Cover art", { exact: true });
  await picker.setInputFiles("docs/public/star.png");
  await expect(picker).toHaveAccessibleDescription("star.png");
  await picker.setInputFiles([]);
  await expect(picker).toHaveAccessibleDescription("This example only reads the filename.");
});

test("slider thumbs expose a distinct name, keyboard bounds and disabled state", async ({
  page,
}) => {
  const main = await visit(page, "controls");
  const low = main.getByRole("slider", { name: "Start", exact: true });
  const high = main.getByRole("slider", { name: "End", exact: true });
  await low.press("ArrowRight");
  await expect(low).toHaveAttribute("aria-valuenow", "13");
  await high.press("End");
  await expect(high).toHaveAttribute("aria-valuenow", "100");
  await low.press("Home");
  await expect(low).toHaveAttribute("aria-valuenow", "0");
  await expect(main.getByRole("slider", { name: "Disabled" })).toBeDisabled();

  const vertical = main.getByRole("slider", { name: "green" });
  await expect(vertical).toHaveAttribute("aria-orientation", "vertical");
  await vertical.press("ArrowUp");
  await expect(vertical).toHaveAttribute("aria-valuenow", "55");
  const arabic = main.getByRole("slider", { name: "مستوى الصوت" });
  await expect(arabic).toHaveCSS("direction", "rtl");
  await arabic.press("ArrowLeft");
  await expect(arabic).toHaveAttribute("aria-valuenow", "41");
});

test("checkbox groups, switches, radios and segmented choices retain native semantics", async ({
  page,
}) => {
  const main = await visit(page, "controls");
  const all = main.getByRole("checkbox", { name: "All tracks" });
  await expect(all).toHaveAttribute("aria-checked", "mixed");
  await all.press("Space");
  await expect(main.getByRole("checkbox", { name: "Piano" })).toBeChecked();
  await expect(all).toBeChecked();
  const headphones = main.getByRole("switch", { name: "Headphone mix" });
  await headphones.press("Space");
  await expect(headphones).not.toBeChecked();
  await main.getByRole("radio", { name: "Stereo" }).press("ArrowLeft");
  await expect(main.getByRole("radio", { name: "Mono" })).toBeChecked();
  await main.getByRole("radio", { name: "Notes" }).press("ArrowRight");
  await expect(main.getByRole("radio", { name: "Keys" })).toBeChecked();
});

test("dialogs enforce a valid draft, restore focus, and confirm removal explicitly", async ({
  page,
}) => {
  const main = await visit(page, "dialogs");
  const rename = main.getByRole("button", { name: "Rename" });
  await rename.press("Enter");
  const modal = page.getByRole("dialog", { name: "Rename track" });
  await modal.getByRole("textbox").fill("");
  await expect(modal.getByRole("button", { name: "Save" })).toBeDisabled();
  await page.keyboard.press("Escape");
  await expect(rename).toBeFocused();
  await rename.press("Enter");
  await modal.getByRole("textbox").fill("Pencil Case");
  await modal.getByRole("button", { name: "Save" }).click();
  await expect(main.getByRole("status", { name: "Track title" })).toHaveText("Pencil Case");
  await main.getByRole("button", { name: "Remove track" }).press("Enter");
  const alert = page.getByRole("alertdialog");
  await expect(alert).toHaveAccessibleName("Remove “Pencil Case”?");
  await page.mouse.click(8, 8);
  await expect(alert).toBeVisible();
  await alert.getByRole("button", { name: "Remove", exact: true }).click();
  await main.getByRole("button", { name: "Undo" }).click();
  await expect(main.getByRole("button", { name: "Remove track" })).toBeEnabled();
});

test("tabs, accordion, pagination and toolbar support keyboard interactions", async ({ page }) => {
  const main = await visit(page, "navigation");
  await main.getByRole("tab", { name: "Music" }).press("ArrowRight");
  const notes = main.getByRole("tab", { name: "Notes" });
  await expect(notes).toBeFocused();
  await notes.press("Enter");
  await expect(main.getByRole("tabpanel", { name: "Notes" })).toContainText("reverb");
  const heading = main.getByRole("button", { name: /move between headings/ });
  await heading.press("Enter");
  await expect(heading).toHaveAttribute("aria-expanded", "true");
  await heading.press("Tab");
  await expect(main.getByRole("button", { name: /more than one/ })).toBeFocused();
  await main.getByRole("button", { name: "Next page" }).click();
  await expect(main.getByRole("button", { name: "Page 4", exact: true })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await main.getByRole("button", { name: "Turn down" }).press("ArrowRight");
  const up = main.getByRole("button", { name: "Turn up" });
  await expect(up).toBeFocused();
  await up.press("Enter");
  await expect(main.getByText("Level 6")).toBeVisible();
});

test("a toast undo action restores the originating state", async ({ page }) => {
  const main = await visit(page, "feedback");
  await main.getByRole("button", { name: "Mute track", exact: true }).click();
  await expect(main.getByRole("button", { name: "Unmute track" })).toBeVisible();
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(main.getByRole("button", { name: "Mute track", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Undo", exact: true })).toBeHidden();
});

test("the lineup underline has room below one or more rows of chips", async ({ page }) => {
  const main = await visit(page, "forms");
  const input = main.getByRole("combobox", { name: "Band lineup" });
  const frame = main.locator(".cr-chips");
  await page.getByRole("radio", { name: "Pink" }).click();
  for (const width of [402, 320]) {
    await page.setViewportSize({ width, height: 820 });
    await expect(frame).toHaveCSS("background-image", "none");
    const closedHeight = await frame.evaluate((element) => element.clientHeight);
    await input.press("ArrowDown");
    await expect(page.getByRole("listbox")).toBeVisible();
    await expect(frame).toHaveCSS("box-shadow", "none");
    await expect(frame).not.toHaveCSS("background-image", "none");
    await expect(frame).toHaveCSS("outline-style", "dashed");
    const clearance = await frame.evaluate((element) => {
      const style = getComputedStyle(element);
      const edge = element.getBoundingClientRect().bottom - parseFloat(style.borderBottomWidth);
      const content = element.querySelectorAll(".cr-chip, .cr-chip-input");
      const bottom = Math.max(
        ...Array.from(content, (item) => item.getBoundingClientRect().bottom),
      );
      return (edge - bottom) / parseFloat(getComputedStyle(document.documentElement).fontSize);
    });
    expect(clearance).toBeGreaterThanOrEqual(0.49);
    await expect(frame).toHaveJSProperty("clientHeight", closedHeight);
    await input.press("Escape");
    await input.press("Tab");
  }
});

test("a multiselect combobox supports selection, chip navigation and removal", async ({ page }) => {
  const main = await visit(page, "forms");
  const input = main.getByRole("combobox", { name: "Band lineup" });
  const drums = main.getByRole("button", { name: "Remove Drums" });
  await expect(drums).toBeVisible();
  await drums.click();
  await expect(drums).toBeHidden();
  await input.fill("sax");
  await page.getByRole("option", { name: "Saxophone" }).click();
  const sax = main.getByRole("button", { name: "Remove Saxophone" });
  await expect(sax).toBeVisible();
  await expect(input).toHaveValue("");
  await input.press("ArrowLeft");
  await expect(main.locator(".cr-chip").filter({ hasText: "Saxophone" })).toBeFocused();
  await page.keyboard.press("Delete");
  await expect(sax).toBeHidden();
  await input.press("Backspace");
  await expect(main.getByRole("button", { name: "Remove Piano" })).toBeHidden();
  await input.press("ArrowDown");
  await expect(page.getByRole("listbox")).toBeVisible();
  await input.press("Tab");
  await expect(page.getByRole("listbox")).toBeHidden();
  await expect(main.getByRole("textbox", { name: "Producer" })).toBeFocused();
  await expect(main.getByRole("heading", { name: "Fields", level: 1 })).toBeVisible();
});

test("drawers anchor at each edge and restore keyboard focus", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const main = await visit(page, "dialogs");
  const launch = main.getByRole("button", { name: "Open mixer" });
  const levels = main.getByRole("status", { name: "Monitor levels" });
  let voice = 75;
  for (const edge of ["Left", "Right", "Top", "Bottom"] as const) {
    await main.getByRole("radio", { name: edge }).click();
    await launch.press("Enter");
    const drawer = page.getByRole("dialog", { name: "Monitor levels" });
    await expect(drawer).toBeVisible();
    // A mounted drawer can still be in Base UI's offscreen starting position.
    await expect
      .poll(() =>
        drawer.evaluate((element, side) => {
          const bounds = element.getBoundingClientRect();
          const distance = {
            Left: bounds.left,
            Right: innerWidth - bounds.right,
            Top: bounds.top,
            Bottom: innerHeight - bounds.bottom,
          }[side];
          return Math.abs(distance);
        }, edge),
      )
      .toBeLessThanOrEqual(1);
    await expect(drawer).toBeFocused();
    await page.keyboard.press("Tab");
    const slider = drawer.getByRole("slider", { name: "Vocals" });
    await expect(slider).toBeFocused();
    await slider.press("ArrowRight");
    if (edge === "Bottom") {
      await drawer.getByRole("button", { name: "Done" }).press("Enter");
    } else {
      await page.keyboard.press("Escape");
    }
    await expect(launch).toBeFocused();
    await expect(levels).toContainText("Vocals " + ++voice);
  }
});
