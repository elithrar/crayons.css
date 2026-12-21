import { readFile } from "node:fs/promises";
import { componentHref, componentNames, componentSlug } from "../docs/directory.js";
import { expect, test, visitExample } from "./browser.js";

const origin = "https://crayons.questionable.services";

for (const [name, target, layer] of [
  ["Tabs", ".cr-tab", "::before"],
  ["Checkbox", ".cr-check", "::after"],
  ["SegmentedControl", ".cr-segment", "::before"],
] as const) {
  test(`${name} sketches only the incoming fill and respects reduced motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    const demo = await visitExample(page, name);
    await expect(page.locator(".ref-props dt").filter({ hasText: "sketchIn" })).toHaveCount(1);
    await expect(page.locator(".ref-body pre code")).toContainText("sketchIn");
    await page.evaluate(() => document.fonts.ready);
    const choice = demo.locator(target).nth(name === "Tabs" ? 1 : 0);
    const size = () => choice.evaluate((el: HTMLElement) => [el.offsetWidth, el.offsetHeight]);
    const before = await size();
    const select = () =>
      choice.evaluate(async (el: HTMLElement) => {
        el.click();
        await new Promise(requestAnimationFrame);
        const motion = el.getAnimations({ subtree: true });
        for (const animation of motion) animation.pause();
        return motion.map((animation) => animation.effect?.getComputedTiming().endTime);
      });
    const frame = async (time: number) => {
      await choice.evaluate((el, ms) => {
        for (const animation of el.getAnimations({ subtree: true })) animation.currentTime = ms;
      }, time);
      return choice.screenshot();
    };
    expect(await select()).toContain(300);
    if (name === "Checkbox") await expect(choice.locator(".cr-check-mark")).toBeVisible();
    // A browser can advance mask-position while painting a single, squashed frame.
    const first = await frame(70);
    const last = await frame(210);
    expect(first.equals(last)).toBe(false);
    const finished = await frame(300);
    expect(await size()).toEqual(before);
    const layers = await choice.evaluate(
      (el, pseudo) => getComputedStyle(el, pseudo).maskImage,
      layer,
    );
    expect(layers.match(/url\(/g)).toHaveLength(1);
    await page.emulateMedia({ reducedMotion: "reduce" });
    // Compare the same element before resetting the demo, which remounts its controls.
    expect(finished.equals(await choice.screenshot())).toBe(true);
    await page.getByRole("button", { name: "Reset example" }).click();
    expect(await select()).toEqual([]);
    await expect(choice).toHaveAttribute(
      name === "Tabs" ? "aria-selected" : "aria-checked",
      "true",
    );
  });
}

test("switching equal-height sketch tabs never stacks the two panels", async ({ page }) => {
  await page.setViewportSize({ width: 385, height: 760 });
  const demo = await visitExample(page, "Tabs");
  await page.evaluate(() => document.fonts.ready);
  const heights = await demo.locator(".cr-tabs").evaluate(async (tabs: HTMLElement) => {
    const sizes = [tabs.offsetHeight];
    // Both panels can be mounted between a selection and the next frame.
    const observer = new MutationObserver(() => sizes.push(tabs.offsetHeight));
    observer.observe(tabs, { childList: true, subtree: true });
    tabs.querySelector<HTMLElement>('[role="tab"][aria-selected="false"]')?.click();
    await new Promise(requestAnimationFrame);
    observer.disconnect();
    return sizes;
  });
  await expect(demo.getByRole("tabpanel", { name: "Side B" })).toBeVisible();
  expect([...new Set(heights)]).toHaveLength(1);
});

test("every public export has its own static demo, source and share image", async ({ request }) => {
  const slugs = new Set(componentNames.map(componentSlug));
  expect(slugs.size).toBe(componentNames.length);
  for (const name of componentNames) {
    const route = componentHref(name);
    const response = await request.get(route);
    expect(response.status(), route).toBe(200);
    const html = await response.text();
    expect(html).toContain("<title>" + name + " · Crayons</title>");
    expect(html).toContain('rel="canonical" href="' + origin + route + '"');
    expect(html).toContain('property="og:image" content="' + origin + '/crayons-social.jpg"');
    expect(html).toContain('data-component="' + name + '"');
    expect(html).toContain('class="ref-props"');
    expect(html).toContain("crayons.css/styles.css");
    await response.dispose();
  }
});

test("a direct link runs and resets the displayed snippet, then keeps the palette while browsing", async ({
  page,
}) => {
  const demo = await visitExample(page, "Button");
  const main = page.getByRole("main");
  const cheers = demo.getByRole("button");
  await expect(cheers).toHaveText("Cheers · 0");
  await cheers.click();
  await expect(cheers).toHaveText("Cheers · 1");
  await main.getByRole("button", { name: "Reset example" }).click();
  await expect(cheers).toHaveText("Cheers · 0");
  const code = main.locator("pre code");
  await expect(code.locator("*")).toHaveCount(0);
  expect(await code.textContent()).toBe(
    (await readFile("docs/reference/Button.tsx", "utf8")).trim(),
  );
  await page.getByRole("radio", { name: "Purple" }).click();
  await expect(cheers).toHaveAttribute("data-crayon", "purple");
  const query = main.getByRole("searchbox", { name: "Search components" });
  await query.fill("banana pancake");
  await expect(main.getByRole("status")).toContainText("No matches");
  await query.fill("slider");
  await query.press("Enter");
  await expect(page).toHaveURL(/\/components\/slider\/$/);
  const start = demo.getByRole("slider", { name: "Start" });
  await start.press("ArrowRight");
  await expect(start).toHaveAttribute("aria-valuenow", "9");
  await expect(demo.locator(".cr-slider")).toHaveAttribute("data-crayon", "purple");
  await page.goBack();
  await expect(cheers).toHaveAttribute("data-crayon", "purple");
  await page.goForward();
  await expect(start).toHaveAttribute("aria-valuenow", "8");
  await query.fill("combobox");
  await query.press("ArrowDown");
  await expect(main.getByRole("link", { name: "Combobox", exact: true })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveTitle("Combobox · Crayons");
});

test("a phone can move between an example, its group, and the component index", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 670 });
  await visitExample(page, "Slider");
  await page.getByRole("link", { name: "Controls", exact: true }).click();
  await expect(page).toHaveURL(/\/#controls$/);
  const individual = page.getByRole("navigation", { name: "Individual examples" });
  await individual.getByRole("link", { name: "Switch", exact: true }).click();
  await expect(page).toHaveURL(/\/components\/switch\/$/);
  await expect(page.locator(".ref-demo").getByRole("switch")).toBeEnabled();
  await page.getByRole("link", { name: "Component index" }).click();
  await expect(page).toHaveURL(/\/components\/$/);
  await expect(page.getByRole("searchbox", { name: "Find a component" })).toBeVisible();
});
