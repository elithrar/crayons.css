import { readFile } from "node:fs/promises";
import * as library from "crayons.css";
import { expect, test, visit } from "./browser.js";

test("the install commands match the README and fit a phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  const main = await visit(page, "install");
  const readme = await readFile("README.md", "utf8");
  for (const name of ["npm", "pnpm"]) {
    const block = main.getByRole("region", { name, exact: true });
    const command = await block.textContent();
    expect(command).toContain("github:elithrar/crayons.css#main");
    expect(readme).toContain(`\n${command}\n`);
    expect(await block.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
});

test("search by use, build an import and follow a component to its example", async ({ page }) => {
  await visit(page);
  await page.getByRole("button", { name: "Components" }).click();
  await page.getByRole("menuitem", { name: "Find a component" }).click();
  const main = page.getByRole("main");
  const search = main.getByRole("searchbox", { name: "Find a component" });
  const links = main.getByRole("link");
  const selected = main.locator("pre code");
  const all = Object.keys(library).sort();
  await expect(search).toBeVisible();
  expect((await links.allInnerTexts()).map((name) => name.trim()).sort()).toEqual(all);
  const top = () => search.evaluate((input) => input.getBoundingClientRect().top);
  const before = await top();
  await search.fill("sketchIn");
  await expect(links).toHaveText([
    "AudioPlayer",
    "AvatarBuilder",
    "Checkbox",
    "Meter",
    "Progress",
    "SegmentedControl",
    "Slider",
    "Tabs",
  ]);
  await search.fill("  DropDOWN  ");
  await expect(links).toHaveText(["Combobox", "Menu", "Select"]);
  expect(Math.abs((await top()) - before)).toBeLessThan(2);
  await main.getByRole("checkbox", { name: "Import Select" }).press("Space");
  await search.fill("music play");
  await expect(links).toHaveText(["AudioPlayer"]);
  await main.getByRole("checkbox", { name: "Import AudioPlayer" }).check();
  const code =
    'import { AudioPlayer, Select } from "crayons.css";\nimport "crayons.css/styles.css";';
  await expect(selected).toHaveText(code);
  await main.getByRole("link", { name: "AudioPlayer" }).click();
  await expect(page).toHaveURL(/\/components\/audio-player\/$/);
  await expect(main.locator(".ref-demo")).toHaveAttribute("data-component", "AudioPlayer");
  await expect(main.getByRole("slider", { name: "Seek" })).toBeEnabled();
  await page.goBack();
  await expect(selected).toHaveText(code);
  await main.getByRole("button", { name: "Clear 2 selected" }).click();
  await expect(selected).toHaveText('import "crayons.css/styles.css";');
  await search.fill("zap-a-doodle");
  await expect(links).toHaveCount(0);
  await main.getByRole("button", { name: "Show everything" }).click();
  await expect(links).toHaveCount(all.length);
});

test("the latest clipboard attempt determines the button state", async ({ page }) => {
  // Hold the first request until a newer copy succeeds.
  await page.addInitScript(() => {
    let count = 0;
    Object.defineProperty(navigator, "clipboard", {
      value: {
        async writeText(value: string) {
          if (++count === 1) {
            await new Promise<void>((resolve) => {
              window.addEventListener("finish-first", () => resolve(), { once: true });
            });
            throw new Error("The earlier request was denied");
          }
          document.body.dataset.copied = value;
        },
      },
    });
  });
  const main = await visit(page, "catalog");
  const button = main.locator("[data-copy-state]");
  await button.click();
  await main.getByRole("checkbox", { name: "Import AudioPlayer" }).check();
  await button.click();
  await expect(button).toHaveText("Copied");
  await expect(page.locator("body")).toHaveAttribute(
    "data-copied",
    'import { AudioPlayer } from "crayons.css";\nimport "crayons.css/styles.css";',
  );
  await page.evaluate(() => {
    window.dispatchEvent(new Event("finish-first"));
    return new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });
  });
  await expect(button).toHaveText("Copied", { timeout: 700 });
});
