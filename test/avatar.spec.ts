import { readFile } from "node:fs/promises";
import { expect, test, visit, visitExample } from "./browser.js";

test("the two downloads match the customized preview, down to the crayon grain", async ({
  page,
}) => {
  const demo = await visitExample(page, "AvatarBuilder");
  const image = demo.getByRole("img", { name: "Avatar preview" });
  const original = await image.getAttribute("src");
  for (const [tab, ...options] of [
    ["Face", "Chiseled", "Umber", "Stars"],
    ["Hair", "Side braid", "Ginger", "Pointed beard"],
    ["Features", "Wink", "Angled", "Pointy", "Gap tooth"],
    ["Extras", "Round", "Varsity jacket", "Teal"],
  ] as const) {
    await demo.getByRole("tab", { name: tab }).click();
    for (const name of options) {
      const radio = demo.getByRole("radio", { name, exact: true });
      const before = await image.getAttribute("src");
      await radio.click();
      await expect(radio).toBeChecked();
      await expect(image).not.toHaveAttribute("src", before!);
    }
  }
  await expect(image).toHaveAccessibleDescription(
    /Chiseled.*Side braid.*Ginger.*Pointed beard.*Wink.*Angled.*Gap tooth.*Varsity jacket.*Teal/,
  );
  const preview = await image.evaluate((img: HTMLImageElement) => img.src);
  expect(preview).not.toBe(original);

  async function save(format: string) {
    const [file] = await Promise.all([
      page.waitForEvent("download"),
      demo.getByRole("button", { name: "Download " + format.toUpperCase() }).click(),
    ]);
    expect(file.suggestedFilename()).toBe("self-portrait." + format);
    return readFile(await file.path());
  }

  const svg = await save("svg");
  expect(svg.toString()).toBe(decodeURIComponent(preview.slice(preview.indexOf(",") + 1)));
  const png = await save("png");
  expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1024, 1024]);
  await page.route("**/saved.png", (route) =>
    route.fulfill({ contentType: "image/png", body: png }),
  );
  const result = await image.evaluate(async (img: HTMLImageElement) => {
    const saved = new Image();
    saved.src = "/saved.png";
    await Promise.all([saved.decode(), img.decode()]);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1024;
    const ctx = canvas.getContext("2d")!;
    const pixels = (source: HTMLImageElement) => {
      ctx.clearRect(0, 0, 1024, 1024);
      ctx.drawImage(source, 0, 0, 1024, 1024);
      return ctx.getImageData(0, 0, 1024, 1024).data;
    };
    const a = pixels(img);
    const b = pixels(saved);
    let error = 0;
    let opaque = 0;
    for (let i = 0; i < a.length; i++) {
      error += Math.abs(a[i]! - b[i]!);
      if (i % 4 === 3 && b[i] === 255) opaque++;
    }
    return { meanError: error / a.length, opaque };
  });
  expect(result.opaque).toBe(1024 * 1024);
  expect(result.meanError).toBeLessThan(1);
});

test("every row of the expanded picker is available on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 });
  const demo = await visitExample(page, "AvatarBuilder");
  const preview = demo.getByRole("img", { name: "Avatar preview" });
  const select = async (label: string, count: number, choice: string) => {
    const group = demo.getByRole("radiogroup", { name: label, exact: true });
    await expect(group.getByRole("radio")).toHaveCount(count);
    const option = group.getByRole("radio", { name: choice, exact: true });
    await option.click();
    await expect(option).toBeChecked();
  };
  await select("Face shape", 9, "Broad jaw");
  await demo.getByRole("tab", { name: "Hair" }).click();
  await select("Hairstyle", 27, "Side-swept curls");
  await select("Hair color", 11, "Soft black");
  await select("Facial hair", 10, "Mutton chops");
  await demo.getByRole("tab", { name: "Features" }).click();
  await select("Eyebrows", 6, "Straight");
  await demo.getByRole("radio", { name: "Straight" }).press("ArrowRight");
  const angled = demo.getByRole("radio", { name: "Angled" });
  await expect(angled).toBeChecked();
  await select("Eyes", 6, "Sleepy");
  await expect(angled).toBeChecked();
  await select("Mouth", 12, "Cat smile");
  await demo.getByRole("tab", { name: "Extras" }).click();
  await select("Glasses", 9, "Amber sunglasses");
  await select("Shirt", 15, "Blue pinstripes");
  await expect(preview).toHaveAccessibleDescription(
    /Broad jaw.*Side-swept curls.*Soft black.*Mutton chops.*Sleepy.*Angled.*Cat smile.*Amber sunglasses.*Blue pinstripes/,
  );
});

test("undo, redo, palette changes and keyboard edits keep the right drawing", async ({ page }) => {
  await visit(page);
  await page.getByRole("button", { name: "Components" }).click();
  await page.getByRole("menuitem", { name: "Avatar builder" }).click();
  await expect(page).toHaveURL(/\/components\/avatar-builder\/$/);
  const demo = page.getByRole("group", { name: "Avatar builder", exact: true });
  const image = demo.getByRole("img", { name: "Avatar preview" });
  const undo = demo.getByRole("button", { name: "Undo" });
  const redo = demo.getByRole("button", { name: "Redo" });
  await expect(undo).toBeDisabled();
  await demo.getByRole("radio", { name: "Round" }).press("ArrowRight");
  await expect(demo.getByRole("radio", { name: "Oval" })).toBeChecked();
  const edited = await image.evaluate((img: HTMLImageElement) => img.src);
  await page
    .getByRole("radiogroup", { name: "Crayon color" })
    .getByRole("radio", { name: "Purple" })
    .click();
  const shuffle = demo.getByRole("button", { name: "Shuffle" });
  await expect(shuffle).toHaveAttribute("data-crayon", "purple");
  await expect(image).toHaveAttribute("src", edited);
  await shuffle.click();
  await expect(image).not.toHaveAttribute("src", edited);
  const shuffled = await image.evaluate((img: HTMLImageElement) => img.src);
  await undo.click();
  await expect(image).toHaveAttribute("src", edited);
  await redo.click();
  await expect(image).toHaveAttribute("src", shuffled);
  await undo.click();
  await demo.getByRole("radio", { name: "Angular" }).click();
  await expect(redo).toBeDisabled();
});

test("the skin swatches show their pigment and the portrait stays put between tabs", async ({
  page,
}) => {
  const demo = await visitExample(page, "AvatarBuilder");
  await page.evaluate(() => document.fonts.ready);
  const swatch = demo.getByRole("radio", { name: "Deep brown" }).locator(".cr-av-swatch");
  const color = await swatch.screenshot();
  await swatch.evaluate((el: HTMLElement) => {
    el.style.color = "white";
  });
  expect(color.equals(await swatch.screenshot())).toBe(false);

  for (const width of [320, 390, 1024, 1280]) {
    await page.setViewportSize({ width, height: 830 });
    const size = () =>
      demo.evaluate((el: HTMLElement) => {
        const img = el.querySelector("img")!;
        return [el.offsetHeight, img.offsetTop, img.offsetLeft, img.offsetWidth, img.offsetHeight];
      });
    const before = await size();
    for (const name of ["Hair", "Features", "Extras", "Face"]) {
      await demo.getByRole("tab", { name }).click();
      await expect(demo.getByRole("tabpanel", { name })).toBeVisible();
      expect(await size(), name + " at " + width).toEqual(before);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width,
      );
    }
  }
  // Check the history controls in a narrow embed and on either side of the column break.
  for (const width of [200, 545, 561]) {
    const clipped = await demo.locator(".cr-avatar-builder").evaluate((el, width) => {
      el.style.width = width + "px";
      const bounds = el.getBoundingClientRect();
      // Gecko can report a shared edge a few hundred-thousandths of a pixel apart.
      return Array.from(el.querySelectorAll("button"))
        .filter((action) => {
          const { left, right } = action.getBoundingClientRect();
          return bounds.left - left > 0.01 || right - bounds.right > 0.01;
        })
        .map((button) => button.getAttribute("aria-label") ?? button.textContent);
    }, width);
    expect(clipped, width + "px").toEqual([]);
  }
});

test("PNG failure leaves the portrait editable and SVG available", async ({ page }) => {
  const demo = await visitExample(page, "AvatarBuilder");
  await page.evaluate(() => {
    HTMLCanvasElement.prototype.toBlob = (callback) => callback(null);
  });
  await demo.getByRole("button", { name: "Download PNG" }).click();
  await expect(demo.getByRole("alert")).toContainText("Couldn't save the PNG");
  await demo.getByRole("radio", { name: "Heart" }).click();
  await expect(demo.getByRole("alert")).toHaveCount(0);
  const [file] = await Promise.all([
    page.waitForEvent("download"),
    demo.getByRole("button", { name: "Download SVG" }).click(),
  ]);
  expect(await file.failure()).toBeNull();
});
