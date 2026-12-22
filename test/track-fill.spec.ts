import type { Locator } from "@playwright/test";
import { expect, test, visit } from "./browser.js";

test.use({ deviceScaleFactor: 2 });

// Compare an interior patch in the same browser run. Stay clear of the thumb,
// the rounded end of the fill, and the changing value label.
async function patch(track: Locator, start: number, vertical = false) {
  await track.scrollIntoViewIfNeeded();
  const box = await track.boundingBox();
  if (!box) throw new Error("Missing track");
  const { x, y, width, height } = box;
  const clip = vertical
    ? { x, y: y + height * start, width, height: height * 0.12 }
    : { x: x + width * start, y, width: width * 0.12, height };
  const png = await track.page().screenshot({ clip });
  return track.page().evaluate(async (data) => {
    const image = new Image();
    image.src = "data:image/png;base64," + data;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(image, 0, 0);
    return Array.from(ctx.getImageData(0, 0, image.width, image.height).data);
  }, png.toString("base64"));
}

// WebKit can resample the grain when a thumb gets focus. Average the largest
// channel change at each pixel to allow for small antialiasing differences.
function difference(a: number[], b: number[]) {
  expect(a.length).toBe(b.length);
  let delta = 0;
  for (let i = 0; i < a.length; i += 4) {
    delta += Math.max(
      Math.abs(a[i]! - b[i]!),
      Math.abs(a[i + 1]! - b[i + 1]!),
      Math.abs(a[i + 2]! - b[i + 2]!),
    );
  }
  return delta / (a.length / 4);
}

test("the slider, progress bar and meter reveal the same wax as their values change", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const main = await visit(page, "feedback");
  const slider = main.getByRole("slider");
  const tracks = main.locator(
    ".cr-slider-track, .cr-gauge:not([data-indeterminate]) .cr-gauge-track",
  );
  await expect(tracks).toHaveCount(3);
  await slider.press("ArrowRight");
  const samples = [];
  for (const track of await tracks.all()) {
    samples.push({ track, partial: await patch(track, 0.18) });
  }
  await slider.press("End");
  for (const { track, partial } of samples) {
    expect(difference(partial, await patch(track, 0.18))).toBeLessThan(9);
  }
  await slider.press("Home");
  for (const { track, partial } of samples) {
    expect(difference(partial, await patch(track, 0.18))).toBeGreaterThan(16);
  }
});

test("a range crops both ends of a single drawing", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const main = await visit(page, "controls");
  const start = page.getByRole("slider", { name: "Start", exact: true });
  const end = main.getByRole("slider", { name: "End", exact: true });
  const track = main.locator(".cr-slider-track").filter({ has: start });
  const fill = track.locator(".cr-slider-fill");
  // Hit testing follows clip-path, while the paint box should always span the rail.
  const coverage = () =>
    fill.evaluate((el: HTMLElement) => {
      const { x, y, width, height } = el.getBoundingClientRect();
      el.style.pointerEvents = "auto";
      const points = [0.06, 0.4, 0.84].map(
        (t) => document.elementFromPoint(x + t * width, y + height / 2) === el,
      );
      el.style.removeProperty("pointer-events");
      return points;
    });
  await track.scrollIntoViewIfNeeded();
  expect(await fill.boundingBox()).toEqual(await track.boundingBox());
  expect(await coverage()).toEqual([false, true, false]);
  await start.press("Home");
  expect(await coverage()).toEqual([true, true, false]);
  await end.press("End");
  expect(await coverage()).toEqual([true, true, true]);
  expect(await fill.boundingBox()).toEqual(await track.boundingBox());
});

test("vertical and right-to-left tracks keep the same origin", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const main = await visit(page, "controls");
  for (const [name, vertical] of [
    ["green", true],
    ["مستوى الصوت", false],
  ] as const) {
    const slider = page.getByRole("slider", { name });
    const track = main.locator(".cr-slider-track").filter({ has: slider });
    const sample = () => patch(track, 0.72, vertical);
    await slider.press("ArrowUp");
    const filled = await sample();
    const box = await track.boundingBox();
    await slider.press("End");
    expect(difference(filled, await sample())).toBeLessThan(9);
    await slider.press("Home");
    expect(difference(filled, await sample())).toBeGreaterThan(16);
    expect(await track.boundingBox()).toEqual(box);
  }
});

test("sketchIn shades the new part without delaying the crop or animating by default", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const main = await visit(page, "controls");
  const level = page.getByRole("slider", { name: "Playback level" });
  const track = main.locator(".cr-slider-track").filter({ has: level });
  const fill = track.locator(".cr-slider-fill");
  const disabled = main.locator(".cr-slider[data-disabled] .cr-slider-fill");
  const durations = (target: Locator) =>
    target.evaluate((el) =>
      el.getAnimations({ subtree: true }).map((a) => a.effect?.getComputedTiming().duration),
    );
  const sample = () => patch(track, 0.23);
  const ahead = () => patch(track, 0.81);
  await level.press("ArrowRight");
  await fill.evaluate((el) => el.getAnimations({ subtree: true }).forEach((a) => a.finish()));
  const original = await sample();
  const bareRail = await ahead();
  const start = Number(await level.inputValue()) / 100;
  await fill.evaluate((el) =>
    el.addEventListener(
      "transitionrun",
      () => {
        for (const animation of el.getAnimations({ subtree: true })) animation.pause();
      },
      { once: true },
    ),
  );
  await level.press("End");
  await expect.poll(() => durations(fill)).toContain(300);
  const sketch = fill.locator(".cr-track-sketch");
  await expect(sketch).toBeVisible();
  // A drag can retarget the strokes every frame. Each pass must make some
  // progress immediately, while leaving a visible gap behind the thumb.
  const frame = (ms: number) =>
    fill.evaluate((el, ms) => {
      for (const animation of el.getAnimations({ subtree: true })) animation.currentTime = ms;
    }, ms);
  await frame(0);
  const started = await sketch.evaluate((el) =>
    el.getAnimations({ subtree: true }).map((a) => a.effect?.getComputedTiming().progress),
  );
  expect(started).toHaveLength(2);
  for (const progress of started) expect(progress).toBeGreaterThan(0);
  await frame(50);
  expect(difference(bareRail, await ahead())).toBeLessThan(9);
  await frame(125);
  const halfway = await sketch.evaluate(
    (el, start) =>
      Array.from(el.querySelectorAll("path"), (path) =>
        path.isPointInStroke(path.getPointAtLength(path.getTotalLength() * ((start + 1) / 2))),
      ),
    start,
  );
  expect(halfway).toEqual([true, false]);
  await frame(250);
  expect(difference(bareRail, await ahead())).toBeGreaterThan(16);
  expect(await durations(disabled)).toEqual([]);
  expect(difference(original, await sample())).toBeLessThan(9);
  await level.press("Home");
  const empty = await sample();
  expect(difference(original, empty)).toBeGreaterThan(16);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(sketch).toBeHidden();
  expect(difference(empty, await sample())).toBeLessThan(9);
  await level.press("End");
  expect(await durations(fill)).toEqual([]);
  expect(difference(original, await sample())).toBeLessThan(9);
});
