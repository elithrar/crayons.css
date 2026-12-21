import type { Locator, Page } from "@playwright/test";
import { expect, test, visit } from "./browser.js";
import { serveConsumer } from "./serve-consumer.js";

// After build:docs, run CRAYONS_SCREENSHOTS=1 npm run test:browser -- screenshots --project=chromium
// The screenshots show the actual component examples in the documentation.
const output = "docs/screenshots/";
const capture = { type: "jpeg", quality: 95, animations: "disabled" } as const;

async function detail(page: Page, element: Locator, name: string) {
  await expect(element).toBeVisible();
  const box = await element.boundingBox();
  if (!box) throw new Error(`Missing example: ${name}`);
  const width = 620;
  const height = 396;
  const x = Math.round(box.x + (box.width - width) / 2);
  const y = Math.round(box.y + (box.height - height) / 2);
  await page.screenshot({
    ...capture,
    path: output + name + ".jpg",
    clip: { x, y, width, height },
  });
}

if (process.env.CRAYONS_SCREENSHOTS === "1") {
  test.use({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  test("compose the social image from the packaged controls", async ({ page }, info) => {
    const { server, url } = await serveConsumer(info.outputPath("social"));
    try {
      await page.setViewportSize({ width: 1200, height: 630 });
      await page.goto(url + "#social");
      await expect(page.getByRole("slider")).toHaveAttribute("aria-valuenow", "64");
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(Array.from(document.images, (image) => image.decode()));
      });
      await page.screenshot({ ...capture, path: "docs/public/crayons-social.jpg" });
    } finally {
      await server.close();
    }
  });

  test("capture the three README examples", async ({ page }) => {
    await visit(page);
    await expect(page.getByRole("slider", { name: "Seek" })).toBeEnabled();
    await page.screenshot({ ...capture, path: output + "sampler.jpg", fullPage: true });

    await visit(page, "palette");
    const group = page
      .locator("section")
      .filter({ has: page.getByRole("heading", { name: "One color for a group" }) });
    await detail(page, group, "colors");

    await page.setViewportSize({ width: 1032, height: 800 });
    await visit(page, "studio");
    await expect(page.getByRole("button", { name: "Save postcard" })).toBeEnabled();
    await detail(page, page.locator(".postcard-paper"), "postcard");
  });
}
