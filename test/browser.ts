import { test as base, expect, type Page } from "@playwright/test";
import { componentHref, type ComponentName } from "../docs/directory.js";

export { expect };
export const test = base.extend({
  page: async ({ page }, run) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await run(page);
    expect(errors, "Browser errors").toEqual([]);
  },
});

export async function visit(page: Page, route = "sampler") {
  await page.goto("/#" + route);
  await expect(page.locator(".book:not([inert])")).toBeVisible();
  const main = page.locator("main[data-page='" + route + "']");
  await expect(main).toBeVisible();
  if (!["sampler", "catalog", "studio", "install"].includes(route)) {
    await expect(main.locator(".guide-examples > :not(.cr-spinner)").first()).toBeVisible();
  }
  await page.evaluate(() => document.fonts.ready);
  return main;
}

// A static example can be visible before React can handle a keypress.
// Wait for the gallery to remove inert before interacting with its controls.
export async function visitExample(page: Page, name: ComponentName) {
  await page.goto(componentHref(name));
  const demo = page.locator(".book:not([inert]) .ref-demo");
  await expect(demo).toHaveAttribute("data-component", name);
  return demo;
}
