import { readFile } from "node:fs/promises";
import { componentHref, componentNames, componentSlug } from "../docs/directory.js";
import { expect, test, visitExample } from "./browser.js";

const origin = "https://crayons.questionable.services";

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
