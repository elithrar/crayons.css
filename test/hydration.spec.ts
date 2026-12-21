import { expect, test } from "./browser.js";

test("the static sampler waits for React before accepting edits", async ({ page }) => {
  // The Promise executor assigns resume synchronously, before navigation starts.
  let resume!: () => void;
  const scripts = new Promise<void>((resolve) => {
    resume = resolve;
  });
  await page.route("**/*.js", async (route) => {
    await scripts;
    await route.continue();
  });
  try {
    await page.goto("/", { waitUntil: "commit" });
    const input = page.locator(".sample-fields input[maxlength]");
    await expect(input).toBeVisible();
    await expect(input).toHaveValue("Pocket Parade");
    // A keystroke in the static markup would be lost when React takes over.
    await input.evaluate((field: HTMLInputElement) => field.focus());
    await expect(input).not.toBeFocused();
  } finally {
    resume();
  }
  const title = page.getByRole("textbox", { name: "Track title" });
  await title.fill("Felt Tips");
  await expect(page.getByRole("group", { name: "Felt Tips" })).toBeVisible();
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("the installation guide is reachable from the static page", async ({ page }) => {
    await page.goto("/");
    const guide = page.getByRole("link", { name: "Read the installation guide" });
    await expect(guide).toBeVisible();
    await expect(guide).toHaveAttribute("href", "https://github.com/elithrar/crayons.css#readme");
  });
});
