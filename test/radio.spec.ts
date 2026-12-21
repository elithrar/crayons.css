import { expect, test, visit } from "./browser.js";
import { recordingURL, tunes } from "../docs/radio.js";

test("Astro sends the sampler and a complete local recording for each tune", async ({
  request,
}) => {
  const page = await request.get("/");
  expect(page.ok()).toBe(true);
  const html = await page.text();
  expect(html).toContain('data-page="sampler"');
  expect(html).toContain('aria-label="Play"');
  expect(html).toContain('src="' + recordingURL(0) + '"');
  for (const [index, tune] of tunes.entries()) {
    const response = await request.get(recordingURL(index));
    expect(response.ok(), tune.title).toBe(true);
    const bytes = await response.body();
    expect(bytes.toString("ascii", 0, 4)).toBe("RIFF");
    expect(bytes.toString("ascii", 8, 12)).toBe("WAVE");
    expect(bytes.readUInt32LE(40)).toBe(bytes.length - 44);
    const seconds = (bytes.length - 44) / bytes.readUInt32LE(28);
    expect(seconds).toBeCloseTo((32 * 60) / tune.bpm, 3);
    const seek = await request.get(recordingURL(index), { headers: { Range: "bytes=44-63" } });
    expect(seek.status()).toBe(206);
    expect(await seek.body()).toEqual(bytes.subarray(44, 64));
  }
});

test("both players reuse a playable recording across quick guide changes", async ({ page }) => {
  await visit(page, "buttons");
  const sources = new Set<string | null>();
  // Leave immediately after the player mounts, while media loading is in flight.
  for (const route of ["sampler", "player"]) {
    const demo = await visit(page, route);
    await expect(demo.locator("audio")).toBeAttached();
    sources.add(await demo.locator("audio").getAttribute("src"));
    await visit(page, "buttons");
    await expect(page.locator("audio")).toHaveCount(0);
  }

  const main = await visit(page);
  await expect(main.getByRole("slider", { name: "Seek" })).toBeEnabled();
  const play = main.getByRole("button", { name: "Play", exact: true });
  await play.click();
  const song = main.locator("audio");
  await expect
    .poll(() => song.evaluate((track: HTMLAudioElement) => track.currentTime))
    .toBeGreaterThan(0);
  await main.getByRole("button", { name: "Pause", exact: true }).click();
  sources.add(await song.getAttribute("src"));
  expect(sources.size).toBe(1);
});
