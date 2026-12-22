import type { Locator } from "@playwright/test";
import { expect, test, visit } from "./browser.js";

test.use({ deviceScaleFactor: 2 });

// Compare an interior patch in the same browser run. Stay clear of the thumb,
// the tip of the stroke, and the changing value label.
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

test("indeterminate progress carries its swatch from one end to the other", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const main = await visit(page, "feedback");
  const track = main.locator(".cr-gauge[data-indeterminate] .cr-gauge-track");
  const sample = async (end: boolean) => {
    await track.locator(".cr-gauge-fill").evaluate((el, end) => {
      const [sweep] = el.getAnimations();
      if (!sweep?.effect) throw new Error("Missing progress sweep");
      sweep.pause();
      sweep.currentTime = end ? Number(sweep.effect.getComputedTiming().duration) : 0;
    }, end);
    return [await patch(track, 0.15), await patch(track, 0.73)] as const;
  };
  const start = await sample(false);
  const end = await sample(true);
  expect(difference(start[0], end[0])).toBeGreaterThan(16);
  expect(difference(start[1], end[1])).toBeGreaterThan(16);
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
      const points = [0.06, 0.4, 0.84].map((t) =>
        el.contains(document.elementFromPoint(x + t * width, y + height / 2)),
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

test("the strokes left behind the moving tip are the finished texture", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const main = await visit(page, "feedback");
  const slider = main.getByRole("slider");
  const tracks = main.locator(
    ".cr-slider-track, .cr-gauge:not([data-indeterminate]) .cr-gauge-track",
  );
  const fills = tracks.locator(".cr-track-fill");
  await expect(fills).toHaveCount(3);
  const finish = () =>
    fills.evaluateAll((els) => {
      for (const el of els) el.getAnimations({ subtree: true }).forEach((a) => a.finish());
    });
  // Compare the same patch at 40–52% of each track. At 125 ms the tip
  // has just passed it, so a second texture arriving later would show up.
  const sample = async () => {
    const result = [];
    for (const track of await tracks.all()) result.push(await patch(track, 0.4));
    return result;
  };
  const frame = (ms: number) =>
    fills.evaluateAll((els, ms) => {
      for (const el of els) {
        for (const a of el.getAnimations({ subtree: true })) a.currentTime = ms;
      }
    }, ms);
  await slider.press("Home");
  await finish();
  const bare = await sample();
  await fills.evaluateAll((els) => {
    for (const el of els) {
      el.addEventListener(
        "transitionrun",
        () => el.getAnimations({ subtree: true }).forEach((a) => a.pause()),
        { once: true },
      );
    }
  });
  await slider.press("End");
  await expect
    .poll(() =>
      fills.evaluateAll((els) =>
        els.every((el) =>
          el.getAnimations({ subtree: true }).some((a) => a.playState === "paused"),
        ),
      ),
    )
    .toBe(true);
  await frame(50);
  const gap = await sample();
  await frame(125);
  const drawn = await sample();
  await finish();
  const finished = await sample();
  for (const [i, before] of bare.entries()) {
    expect(difference(before, gap[i]!)).toBeLessThan(9);
    expect(difference(before, drawn[i]!)).toBeGreaterThan(16);
    expect(difference(drawn[i]!, finished[i]!)).toBeLessThan(9);
  }
});

test("sketchIn traces one stroke, crops immediately and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const main = await visit(page, "controls");
  const level = page.getByRole("slider", { name: "Playback level" });
  const track = main.locator(".cr-slider-track").filter({ has: level });
  const fill = track.locator(".cr-slider-fill");
  const disabled = main.locator(".cr-slider[data-disabled] .cr-slider-fill");
  const sample = () => patch(track, 0.23);
  const durations = (target: Locator) =>
    target.evaluate((el) =>
      el.getAnimations({ subtree: true }).map((a) => a.effect?.getComputedTiming().duration),
    );
  await level.press("ArrowRight");
  await fill.evaluate((el) => el.getAnimations({ subtree: true }).forEach((a) => a.finish()));
  const original = await sample();
  await fill.evaluate((el) =>
    el.addEventListener(
      "transitionrun",
      () => el.getAnimations({ subtree: true }).forEach((a) => a.pause()),
      { once: true },
    ),
  );
  await level.press("End");
  await expect.poll(() => durations(fill)).toEqual([250]);
  // A drag can retarget the stroke every frame. It must advance even
  // before the clock ticks, without any other paint following behind.
  const stroke = fill.locator("path");
  const progress = await stroke.evaluate((path) => {
    const [animation] = path.getAnimations();
    if (!animation) return 0;
    animation.currentTime = 0;
    return animation.effect?.getComputedTiming().progress;
  });
  expect(progress).toBeGreaterThan(0);
  await expect(disabled.locator("path")).toBeVisible();
  expect(await durations(disabled)).toEqual([]);
  expect(difference(original, await sample())).toBeLessThan(9);
  await level.press("Home");
  const empty = await sample();
  expect(difference(original, empty)).toBeGreaterThan(16);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await level.press("End");
  await expect(stroke).toBeVisible();
  expect(await durations(fill)).toEqual([]);
  expect(difference(original, await sample())).toBeLessThan(9);
});
