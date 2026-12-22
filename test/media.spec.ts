import { readFile } from "node:fs/promises";
import { expect, test, visit } from "./browser.js";

test("play, pause, seek, volume and skip use real audio and keep the mix", async ({ page }) => {
  const main = await visit(page, "player");
  const audio = main.locator("audio");
  const seek = main.getByRole("slider", { name: "Seek" });
  await expect(seek).toBeEnabled();
  const track = main.locator(".cr-timeline .cr-slider-track");
  const initialRail = await track.boundingBox();
  await expect(track.locator("[data-sketch-in]")).toHaveCount(1);
  await expect(main.getByText("Pocket Parade", { exact: true })).toBeVisible();
  await main.getByRole("button", { name: "Repeat" }).click();
  await main.getByRole("button", { name: "Volume" }).click();
  const popup = page.getByRole("dialog", { name: "Volume" });
  await expect(popup.locator(".cr-slider-fill[data-sketch-in]")).toHaveCount(1);
  const level = popup.getByRole("slider", { name: "Volume" });
  await level.press("ArrowLeft");
  await expect(level).toHaveAttribute("aria-valuenow", "99");
  await popup.getByRole("button", { name: "Mute" }).click();
  await page.keyboard.press("Escape");
  await expect(popup).toBeHidden();
  await main.getByRole("button", { name: "Play", exact: true }).click();
  await expect
    .poll(() => audio.evaluate((element: HTMLAudioElement) => element.currentTime))
    .toBeGreaterThan(0);
  await main.getByRole("button", { name: "Pause", exact: true }).click();
  await expect.poll(() => audio.evaluate((element: HTMLAudioElement) => element.paused)).toBe(true);
  await seek.press("Home");
  await seek.press("PageUp");
  await expect
    .poll(() => audio.evaluate((element: HTMLAudioElement) => element.currentTime))
    .toBeCloseTo(5, 1);
  expect(await track.boundingBox()).toEqual(initialRail);
  await main.getByRole("button", { name: "Play", exact: true }).click();
  await main.getByRole("button", { name: "Next track" }).click();
  await expect(main.getByText("Paper Planes", { exact: true })).toBeVisible();
  await expect(main.getByRole("button", { name: "Pause" })).toBeVisible();
  await expect
    .poll(() =>
      audio.evaluate((element: HTMLAudioElement) => ({
        // WebKit reports the mixer level as a fraction, e.g. 0.9900084 for 99%.
        volumePercent: Math.round(element.volume * 100),
        muted: element.muted,
        loop: element.loop,
        paused: element.paused,
      })),
    )
    .toEqual({ volumePercent: 99, muted: true, loop: true, paused: false });
  await main.getByRole("button", { name: "Pause" }).click();
  await main.getByRole("button", { name: "Previous track" }).click();
  await expect(main.getByText("Pocket Parade", { exact: true })).toBeVisible();
  await expect(main.getByRole("button", { name: "Play", exact: true })).toBeVisible();
});

test("Home works when pausing before the first timeupdate reaches the slider", async ({ page }) => {
  const main = await visit(page, "player");
  const audio = main.locator("audio");
  const seek = main.getByRole("slider", { name: "Seek" });
  const time = () => audio.evaluate((track: HTMLAudioElement) => track.currentTime);
  await expect(seek).toBeEnabled();
  // Keep the real media clock running but hold back its queued notifications.
  await audio.evaluate((track: HTMLAudioElement) => {
    track.muted = true;
    track.addEventListener("timeupdate", (event) => event.stopImmediatePropagation(), true);
  });
  await main.getByRole("button", { name: "Play", exact: true }).click();
  await expect.poll(time).toBeGreaterThan(0.1);
  await expect(seek).toHaveAttribute("aria-valuenow", "0");
  await main.getByRole("button", { name: "Pause", exact: true }).click();
  await seek.press("Home");
  await expect.poll(time).toBeCloseTo(0, 1);
  await seek.press("PageUp");
  await expect.poll(time).toBeCloseTo(5, 1);
});

test("changing the visible title and ink level updates the live examples", async ({ page }) => {
  const main = await visit(page);
  await main.getByRole("textbox", { name: "Track title" }).fill("Felt Tips");
  await expect(main.getByRole("group", { name: "Felt Tips" })).toBeVisible();
  const ink = main.getByRole("slider", { name: "Ink level" });
  await ink.press("Home");
  await expect(main.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  await ink.press("End");
  await expect(main.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  await main.getByRole("checkbox", { name: "Doodles" }).click();
  await expect(main.locator(".cr-sticker").first()).not.toBeVisible();
  await main.getByRole("switch", { name: "Tape" }).click();
  await expect(main.locator(".sample-player")).not.toHaveAttribute("data-tape", "true");
});

test("rapid skips preserve playback until a listener pauses", async ({ page }) => {
  const main = await visit(page, "player");
  const next = main.getByRole("button", { name: "Next track" });
  const previous = main.getByRole("button", { name: "Previous track" });
  const audio = main.locator("audio");
  const time = () => audio.evaluate((track: HTMLAudioElement) => track.currentTime);
  await main.getByRole("button", { name: "Play", exact: true }).click();
  await expect.poll(time).toBeGreaterThan(0);
  for (const button of [next, next, previous, next, previous, previous, next, next])
    await button.press("Enter");
  await expect(main.getByText("Rubber Band", { exact: true })).toBeVisible();
  await expect.poll(time).toBeGreaterThan(0);
  await main.getByRole("button", { name: "Pause", exact: true }).click();
  await next.press("Enter");
  await previous.press("Enter");
  await expect(main.getByText("Rubber Band", { exact: true })).toBeVisible();
  await expect(audio).toHaveJSProperty("paused", true);
});

test("the postcard download contains a customized 1200 × 800 PNG", async ({ page }) => {
  const main = await visit(page, "studio");
  const save = main.getByRole("button", { name: "Save postcard" });
  await expect(save).toBeEnabled();
  const preview = main.locator("canvas");
  const sky = () =>
    preview.evaluate((canvas: HTMLCanvasElement) =>
      Array.from(canvas.getContext("2d")!.getImageData(238, 190, 1, 1).data),
    );
  const original = await sky();
  await main.getByRole("textbox", { name: "Message" }).fill("Crayons on the moon");
  await main.getByRole("button", { name: "flower" }).click();
  await main.getByRole("radio", { name: "Green" }).click();
  await main.getByRole("checkbox", { name: "Add a postmark" }).click();
  await expect(preview).toHaveAccessibleName(/flower against a green sky.*Crayons on the moon/);
  await expect.poll(sky).not.toEqual(original);

  const [download] = await Promise.all([
    page.waitForEvent("download", { timeout: 6000 }),
    save.click(),
  ]);
  expect(download.suggestedFilename()).toBe("postcard.png");
  const bytes = await readFile(await download.path());
  expect(bytes.length).toBeGreaterThan(60000);
  expect(bytes.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  expect(bytes.readUInt32BE(16)).toBe(1200);
  expect(bytes.readUInt32BE(20)).toBe(800);
});

test("every crayon repaints the player and shortcuts without replacing the playing track", async ({
  page,
}) => {
  const main = await visit(page);
  const transport = main.locator(".cr-transport");
  const audio = main.locator("audio");
  const picker = page.getByRole("radiogroup", { name: "Crayon color" });
  await expect(transport.locator(".cr-play")).toHaveAttribute("data-crayon", "red");
  await transport.getByRole("button", { name: "Play", exact: true }).click();
  const time = () => audio.evaluate((a: HTMLAudioElement) => a.currentTime);
  await expect.poll(time).toBeGreaterThan(0);
  const playing = await audio.elementHandle();
  const fills = new Set(),
    symbols = new Set();
  for (const color of [
    "Yellow",
    "Red",
    "Green",
    "Orange",
    "Pink",
    "Blue",
    "Purple",
    "Teal",
    "Graphite",
  ]) {
    await picker.getByRole("radio", { name: color, exact: true }).click();
    const ink = color.toLowerCase();
    await expect(transport.locator(".cr-play")).toHaveAttribute("data-crayon", ink);
    await expect(transport.locator(".cr-icon-button")).toHaveCount(4);
    await expect(transport.locator('[data-crayon="' + ink + '"]')).toHaveCount(5);
    await expect(main.getByRole("button", { name: "Next tune", exact: true })).toHaveAttribute(
      "data-crayon",
      ink,
    );
    await expect(main.getByRole("button", { name: "Previous tune", exact: true })).toHaveAttribute(
      "data-crayon",
      ink,
    );
    const paint = await transport
      .locator(".cr-play")
      .evaluate((el) => getComputedStyle(el, "::before").backgroundColor);
    const glyphs = await transport
      .locator(".cr-icon-button .cr-icon")
      .evaluateAll((nodes) => nodes.map((n) => getComputedStyle(n).color));
    expect(new Set(glyphs).size).toBe(1);
    fills.add(paint);
    symbols.add(glyphs[0]);
  }
  expect(fills.size).toBe(9);
  expect(symbols.size).toBe(9);
  expect(await audio.evaluate((a, before) => a === before, playing)).toBe(true);
  await expect(audio).toHaveJSProperty("paused", false);
  await main.getByRole("button", { name: "Volume", exact: true }).click();
  await expect(page.getByRole("dialog", { name: "Volume" })).toHaveAttribute(
    "data-crayon",
    "graphite",
  );
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Components", exact: true }).click();
  await page.getByRole("menuitem", { name: "Music player" }).click();
  await expect(page.locator(".player-demo .cr-play")).toHaveAttribute("data-crayon", "graphite");
  await picker.getByRole("radio", { name: "Green", exact: true }).click();
  await expect(page.locator(".player-demo .cr-play")).toHaveAttribute("data-crayon", "green");
});
