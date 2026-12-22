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
  return track.page().screenshot({ clip });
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
    expect(partial.equals(await patch(track, 0.18))).toBe(true);
  }
  await slider.press("Home");
  for (const { track, partial } of samples) {
    expect(partial.equals(await patch(track, 0.18))).toBe(false);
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
    expect(filled.equals(await sample())).toBe(true);
    await slider.press("Home");
    expect(filled.equals(await sample())).toBe(false);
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
  await level.press("ArrowRight");
  await fill.evaluate((el) => el.getAnimations({ subtree: true }).forEach((a) => a.finish()));
  const original = await sample();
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
  expect(await durations(disabled)).toEqual([]);
  expect(original.equals(await sample())).toBe(true);
  await level.press("Home");
  const empty = await sample();
  expect(original.equals(empty)).toBe(false);
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(empty.equals(await sample())).toBe(true);
  await level.press("End");
  expect(await durations(fill)).toEqual([]);
  expect(original.equals(await sample())).toBe(true);
});
