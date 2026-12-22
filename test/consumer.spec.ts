import { join } from "node:path";
import type { PreviewServer } from "vite";
import { expect, test } from "./browser.js";
import { serveConsumer } from "./serve-consumer.js";

let server: PreviewServer;
let url: string;

test.beforeAll(async ({ browserName }, worker) => {
  const dir = join(worker.project.outputDir, "consumer-" + browserName + "-" + worker.workerIndex);
  ({ server, url } = await serveConsumer(dir));
});

test.afterAll(async () => {
  await server?.close();
});

test("controlled and uncontrolled avatar editors remain independent inside a form", async ({
  page,
}) => {
  await page.goto(url + "#portraits");
  const profile = page.getByRole("group", { name: "Profile", exact: true });
  const guest = page.getByRole("group", { name: "Guest portrait", exact: true });
  const saved = page.getByRole("img", { name: "Saved portrait" });
  const preview = profile.getByRole("img", { name: "Avatar preview" });
  await profile.getByRole("radio", { name: "Heart" }).click();
  await expect(preview).toHaveAccessibleDescription(/Heart.*Buzz cut/);
  await profile.getByRole("tab", { name: "Features" }).click();
  await profile.getByRole("radio", { name: "One raised" }).click();
  await expect(preview).toHaveAccessibleDescription(/Eyebrows – One raised/);
  await profile.getByRole("tab", { name: "Face" }).click();
  await expect(saved).toHaveAttribute(
    "src",
    await preview.evaluate((el: HTMLImageElement) => el.src),
  );
  await page.evaluate(() => {
    URL.createObjectURL = () => {
      throw new Error("Object URLs unavailable");
    };
  });
  await profile.getByRole("button", { name: "Download SVG" }).click();
  await expect(page.getByRole("status", { name: "Failed format" })).toHaveText("svg");
  await guest.getByRole("radio", { name: "Wide" }).click();
  await expect(profile.getByRole("radio", { name: "Heart" })).toBeChecked();
  await page.getByRole("button", { name: "Load another profile" }).click();
  await expect(profile.getByRole("radio", { name: "Angular" })).toBeChecked();
  await expect(preview).toHaveAccessibleDescription(/Eyebrows – Natural/);
  await expect(profile.getByRole("button", { name: "Undo" })).toBeDisabled();
  await page.getByRole("button", { name: "Lock guest" }).click();
  await expect(guest.getByRole("button", { name: "Shuffle" })).toBeDisabled();
  await expect(guest.getByRole("radio", { name: "Wide" })).toBeDisabled();
  await expect(profile.getByRole("button", { name: "Shuffle" })).toBeEnabled();
  await page.getByRole("button", { name: "Reset portraits" }).click();
  await expect(guest.getByRole("radio", { name: "Square" })).toBeChecked();
  await expect(profile.getByRole("radio", { name: "Angular" })).toBeChecked();
  const data = page.getByRole("status", { name: "Form data" });
  await expect(data).toBeEmpty();
  await page.getByRole("button", { name: "Save form" }).click();
  await expect(data).toHaveText("{}");
});

test("reset restores the default tags and clears a required error unless cancelled", async ({
  page,
}) => {
  await page.goto(url + "?inline#extra-fields");
  const input = page.getByRole("textbox", { name: "Extras" });
  const reset = page.getByRole("button", { name: "Clear fields" });
  const remove = page.getByRole("button", { name: "Remove Oats" });
  await remove.click();
  await page.getByRole("button", { name: "Save order" }).click();
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await reset.click();
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await expect(remove).toHaveCount(0);
  await page.getByRole("button", { name: "Allow reset" }).click();
  await reset.click();
  await expect(remove).toBeVisible();
  await expect(input).not.toHaveAttribute("aria-invalid", "true");
  await expect(page.locator(".cr-error")).toHaveCount(0);
  await remove.click();
  await reset.click();
  await expect(remove).toBeVisible();
});

test("nonmodal dialogs and drawers leave the page interactive", async ({ page }) => {
  await page.goto(url + "#modeless");
  let count = 0;
  for (const name of ["Dialog", "Drawer"]) {
    await page.getByRole("button", { name }).click();
    const popup = page.getByRole("dialog", { name: "Song notes" });
    await expect(popup).toBeVisible();
    await page.getByRole("button", { name: "Score " + count }).click();
    await expect(page.getByRole("button", { name: "Score " + ++count })).toBeVisible();
    await expect(popup).toBeVisible();
    await popup.getByRole("button", { name: "Done" }).click();
    await expect(popup).toBeHidden();
  }
});

test("a loading spinner keeps the button and its neighbors in place", async ({ page }) => {
  await page.goto(url + "#motion");
  const save = page.getByRole("button", { name: "Save" });
  await expect(save).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const layout = () =>
    page
      .locator(".cr-group > button")
      .evaluateAll((buttons: HTMLButtonElement[]) =>
        buttons.map((button) => [
          button.offsetLeft,
          button.offsetTop,
          button.offsetWidth,
          button.offsetHeight,
        ]),
      );
  const before = await layout();
  await save.press("Enter");
  await expect(save).toBeDisabled();
  await expect(save.locator(".cr-spin")).toBeVisible();
  expect(await layout()).toEqual(before);
});

for (const [trigger, popup, item] of [
  ["Playback", "menu", "menuitemcheckbox"],
  ["Tracks", "listbox", "option"],
] as const) {
  test(`a checkmark doesn't resize an open ${popup}`, async ({ page }) => {
    await page.goto(url + "#motion");
    await page
      .getByRole(popup === "menu" ? "button" : "combobox", { name: trigger })
      .press("Enter");
    const panel = page.getByRole(popup);
    const choice = page.getByRole(item);
    await expect(panel).toHaveCSS("opacity", "1");
    await page.evaluate(() => document.fonts.ready);
    const size = () => panel.evaluate((el: HTMLElement) => [el.offsetWidth, el.offsetHeight]);
    const before = await size();
    await choice.click();
    await expect(choice.locator(".cr-selected")).toBeVisible();
    expect(await size()).toEqual(before);
    await choice.click();
    await expect(choice.locator(".cr-selected")).toBeHidden();
    expect(await size()).toEqual(before);
  });
}

for (const { query, closing, before, after } of [
  {
    query: "",
    closing: "Take 3",
    before: ["Take 4", "Take 3", "Take 2"],
    after: ["Take 4", "Take 2", "Take 1"],
  },
  { query: "?single", closing: "Take 4", before: ["Take 4"], after: ["Take 3"] },
]) {
  test(`a closing toast reserves its row until it leaves (limit ${before.length})`, async ({
    page,
  }) => {
    await page.goto(url + query + "#queue");
    // Hold the exit open so the assertion doesn't race a 140ms transition on CI.
    await page.addStyleTag({
      content: ".cr-toast[data-ending-style] { transition-duration: 30s; }",
    });
    const add = page.getByRole("button", { name: "Queue a take" });
    for (let i = 0; i < 4; i++) await add.click();
    const stack = page.locator(".cr-toasts");
    const visible = stack.locator(".cr-toast:visible .cr-label");
    const outgoing = stack.locator(".cr-toast").filter({ hasText: closing });
    const queued = stack.locator(".cr-toast").filter({ hasText: after.at(-1) });
    await expect(visible).toHaveText(before);
    await expect(outgoing).toHaveCSS("opacity", "1");
    const height = await stack.evaluate((el) => el.clientHeight);

    await outgoing.getByRole("button", { name: "Dismiss" }).click();
    await expect(outgoing).toHaveAttribute("data-ending-style", "");
    expect(await stack.evaluate((el) => el.clientHeight)).toBe(height);
    expect(await visible.allTextContents()).toEqual(before);
    await expect(queued).toHaveJSProperty("inert", true);

    await outgoing.evaluate((el) => el.getAnimations().forEach((animation) => animation.finish()));
    await expect(outgoing).not.toBeAttached();
    await expect(visible).toHaveText(after);
    await expect(queued).toHaveJSProperty("inert", false);
  });
}

test("a stack of notifications stays reachable at large text sizes", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 390 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(url + "#queue");
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  const add = page.getByRole("button", { name: "Queue a take" });
  for (let i = 0; i < 3; i++) await add.press("Enter");
  const stack = page.locator(".cr-toasts");
  await expect(stack.locator(".cr-toast")).toHaveCount(3);
  await expect(stack).toBeInViewport({ ratio: 0.98 });
  expect(await stack.evaluate((element) => element.scrollHeight > element.clientHeight)).toBe(true);
  await page.keyboard.press("F6");
  await expect
    .poll(() => stack.evaluate((element) => element.contains(document.activeElement)))
    .toBe(true);
  for (const index of [1, 2, 3]) {
    const message = stack.locator(".cr-toast").filter({ hasText: "Take " + index });
    const dismiss = message.getByRole("button", { name: "Dismiss" });
    await dismiss.focus();
    await expect(dismiss).toBeInViewport({ ratio: 0.99 });
    await page.keyboard.press("Enter");
    await expect(message).toBeHidden();
  }
});

test("adding and removing a local color preserves the form and its portal", async ({ page }) => {
  await page.goto(url);
  const song = page.getByRole("textbox", { name: "Song" });
  const beat = page.getByRole("checkbox", { name: "Keep the beat" });
  const tempo = page.getByRole("slider", { name: "Tempo", exact: true });
  await expect(song).toHaveAttribute("id", "title");
  await expect(song).toHaveAccessibleDescription("Give your track a name");
  await song.fill("Highway 9");
  await tempo.press("End");
  await beat.check();
  for (const [action, color] of [
    ["Use red", "red"],
    ["Use green", "green"],
    ["Inherit", "purple"],
  ] as const) {
    await page.getByRole("button", { name: action }).click();
    await expect(song).toHaveAttribute("data-crayon", color);
    await expect(song).toHaveValue("Highway 9");
    await expect(tempo).toHaveAttribute("aria-valuenow", "160");
    await expect(beat).toBeChecked();
    await page.getByRole("button", { name: "Track" }).press("Enter");
    await expect(page.getByRole("menu")).toHaveAttribute("data-crayon", color);
    await expect(page.getByRole("menuitem", { name: "Solo" })).toBeDisabled();
    await page.keyboard.press("Escape");
  }
  await page.getByRole("button", { name: "Focus song" }).click();
  await expect(song).toBeFocused();
});

test("a form can submit named controls and restore defaults", async ({ page }) => {
  await page.goto(url);
  const data = () =>
    page
      .locator("form")
      .evaluate((form: HTMLFormElement) => Object.fromEntries(new FormData(form)));
  await page.getByRole("textbox", { name: "Song" }).fill("Whistle");
  await page.getByRole("textbox", { name: "Notes" }).fill("Two parts");
  await page.getByRole("button", { name: "Increase" }).click();
  await expect(page.getByRole("button", { name: "Increase" })).toBeDisabled();
  await page.getByRole("slider", { name: "Tempo", exact: true }).press("ArrowRight");
  await page.getByRole("checkbox", { name: "Keep the beat" }).check();
  await page.getByRole("switch", { name: "Monitor" }).click();
  await page.getByRole("radio", { name: "Stereo" }).click();
  await expect.poll(data).toEqual({
    song: "Whistle",
    notes: "Two parts",
    takes: "3",
    tempo: "81",
    keep: "yes",
    mix: "stereo",
  });
  const lock = page.getByRole("button", { name: "Lock reset" });
  const reset = page.getByRole("button", { name: "Reset", exact: true });
  await lock.click();
  await reset.click();
  await expect(page.getByRole("textbox", { name: "Song" })).toHaveValue("Whistle");
  await expect(page.getByRole("slider", { name: "Tempo", exact: true })).toHaveAttribute(
    "aria-valuenow",
    "81",
  );
  await lock.click();
  await reset.click();
  await expect.poll(data).toEqual({
    song: "",
    notes: "",
    takes: "2",
    tempo: "80",
    monitor: "yes",
    mix: "mono",
  });
});

test("trigger descriptions survive a tooltip's open and close", async ({ page }) => {
  await page.goto(url);
  const trigger = page.getByRole("button", { name: "Skip" });
  await expect(trigger).toHaveAccessibleDescription("Wears out the tape.");
  await trigger.focus();
  await expect(trigger).toHaveAccessibleDescription("Wears out the tape. Fast forward");
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAccessibleDescription("Wears out the tape.");
});

test("media failure is recoverable and a color change keeps the playing element", async ({
  page,
}) => {
  await page.goto(url + "#audio");
  const seek = page.getByRole("slider", { name: "Seek" });
  await expect(page.getByRole("alert")).toContainText("retry");
  await expect(seek).toBeDisabled();
  await page.getByRole("button", { name: "Load recording" }).click();
  await expect(page.getByRole("alert")).toBeHidden();
  await expect(seek).toBeEnabled();
  await page.getByRole("button", { name: "Play", exact: true }).click();
  const media = await page.locator("audio").elementHandle();
  const paused = () => media.evaluate((element: HTMLAudioElement) => element.paused);
  await expect.poll(paused).toBe(false);
  for (const state of ["blue", null]) {
    await page.getByRole("button", { name: "Change color" }).click();
    await expect.poll(() => page.locator(".cr-player").getAttribute("data-crayon")).toBe(state);
    expect(await media.evaluate((element) => element.isConnected)).toBe(true);
    expect(await paused()).toBe(false);
  }
  await page.getByRole("button", { name: "Remove" }).click();
  await expect.poll(paused).toBe(true);
});

test("WebVTT captions follow native playback and seeking", async ({ page }) => {
  await page.goto(url + "#audio");
  await page.getByRole("button", { name: "Load recording" }).click();
  const seek = page.getByRole("slider", { name: "Seek" });
  await expect(seek).toBeEnabled();
  await page.getByRole("button", { name: "Play", exact: true }).click();
  const caption = page.locator(".cr-caption");
  await expect(caption).toHaveAttribute("lang", "en");
  await expect(caption).toHaveText("A mallet melody");
  await page.getByRole("button", { name: "Pause" }).click();
  await seek.press("PageUp");
  await expect(caption).toHaveText("Here comes the bass");
});

test("translated player controls keep the portal language and signal a completed track", async ({
  page,
}) => {
  await page.goto(url + "#fr");
  await expect(page.getByRole("alert")).toHaveText("Lecture impossible.");
  await page.getByRole("button", { name: "Load recording" }).click();
  const seek = page.getByRole("slider", { name: "Position" });
  await expect(seek).toBeEnabled();
  await expect(seek).toHaveAttribute("aria-valuetext", "0 sur 16 s");
  await page.getByRole("button", { name: "Volume sonore" }).click();
  const volume = page.getByRole("dialog", { name: "Volume sonore" });
  await expect(volume).toHaveAttribute("lang", "fr");
  const mute = volume.getByRole("button", { name: "Couper le son" });
  await mute.click();
  await expect(mute).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(volume).toBeHidden();
  await expect(page.getByRole("button", { name: "Répéter" })).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  const play = page.getByRole("button", { name: "Lire" });
  await play.click();
  await expect(page.getByRole("button", { name: "Mettre en pause" })).toBeVisible();
  // A play request can precede the first decoded audio frame on a cold device.
  await expect
    .poll(() => page.locator("audio").evaluate((audio: HTMLAudioElement) => audio.currentTime))
    .toBeGreaterThan(0);
  await seek.press("End");
  await expect(page.getByRole("status", { name: "Tracks completed" })).toHaveText("1");
  await expect(page.locator("audio")).toHaveJSProperty("paused", true);
  await expect(page.locator("audio")).toHaveJSProperty("error", null);
  await expect(play).toBeVisible();
});

test("a disabled fieldset disables native inputs and composite controls", async ({ page }) => {
  await page.goto(url);
  const fieldset = page.getByRole("group", { name: "Archived", exact: true });
  await expect(fieldset).toHaveJSProperty("disabled", true);
  for (const role of ["textbox", "checkbox", "switch", "radio", "slider", "combobox"] as const) {
    await expect(fieldset.getByRole(role)).toBeDisabled({ timeout: 1800 });
  }
});

test("RTL moves the slider's keyboard and visual position together", async ({ page }) => {
  await page.goto(url + "#rtl");
  const slider = page.getByRole("slider", { name: "Tempo", exact: true });
  await expect(slider).toHaveAttribute("aria-valuenow", "80");
  // The page uses English text with RTL direction. The first 20% is on the right.
  const fill = page.locator(".cr-slider-track").filter({ has: slider }).locator(".cr-slider-fill");
  await expect(fill).toHaveCSS("clip-path", /^inset\(0px 0% 0px 80%\)$/);
  const x = () => slider.evaluate((el) => el.getBoundingClientRect().left);
  const before = await x();
  await slider.press("ArrowLeft");
  await expect(slider).toHaveAttribute("aria-valuenow", "81");
  await expect.poll(x).toBeLessThan(before);
  await slider.press("ArrowRight");
  await expect(slider).toHaveAttribute("aria-valuenow", "80");
});
