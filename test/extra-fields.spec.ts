import { expect, test, visitExample } from "./browser.js";
import { serveConsumer } from "./serve-consumer.js";

test("autocomplete accepts a suggestion and also keeps unlisted text", async ({ page }) => {
  await visitExample(page, "Autocomplete");
  const field = page.getByRole("combobox", { name: "Genre" });
  await field.fill("electro");
  await expect(page.getByRole("option")).toHaveText(["Electro funk", "Electro swing"]);
  await field.press("ArrowDown");
  await field.press("Enter");
  await expect(field).toHaveValue("Electro funk");
  await field.fill("Pasta punk");
  await expect(
    page.getByText("Keep it. You just invented a genre!", { exact: true }),
  ).toBeVisible();
  await field.press("Tab");
  await expect(field).toHaveValue("Pasta punk");
  await visitExample(page, "Label");
  await page.getByText("Track name", { exact: true }).click();
  await expect(page.getByRole("textbox", { name: "Track name" })).toBeFocused();
});

test("pasted tags replace a selection, skip duplicates and keep rejected values", async ({
  page,
}) => {
  await visitExample(page, "TagInput");
  const field = page.getByRole("textbox", { name: "In the band" });
  const remove = (name: string) =>
    page.getByRole("button", { name: "Remove " + name, exact: true });
  await field.fill("Flwrongms");
  await field.evaluate((input: HTMLInputElement) => {
    input.setSelectionRange(2, 7);
    const data = new DataTransfer();
    data.setData("text/plain", "ute, Bass\r\nKeys, Dru");
    // Firefox ignores clipboardData in a constructed ClipboardEvent.
    const paste = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(paste, "clipboardData", { value: data });
    input.dispatchEvent(paste);
  });
  await expect(field).toHaveValue("");
  for (const tag of ["Bass", "Kazoo", "Flute", "Keys", "Drums"])
    await expect(remove(tag)).toHaveCount(1);
  await field.fill("Guitar");
  await field.press("Enter");
  await expect(page.getByRole("alert")).toContainText("5");
  await expect(field).toHaveValue("Guitar");
  await remove("Drums").click();
  await expect(field).toBeFocused();
  await field.press(",");
  await expect(remove("Guitar")).toBeVisible();
  await field.press("Backspace");
  await expect(remove("Guitar")).toHaveCount(0);
  await field.fill("Viola");
  await field.press("Tab");
  await expect(field).not.toBeFocused();
  await expect(remove("Viola")).toBeVisible();
  await field.fill("東京");
  await field.dispatchEvent("compositionstart");
  await field.press("Enter");
  await expect(field).toHaveValue("東京");
  await expect(page.getByRole("alert")).toHaveCount(0);
  await field.dispatchEvent("compositionend");
});

test("a reveal toggle, external tags and controlled tags respect native form behavior", async ({
  page,
}, info) => {
  const { url, server } = await serveConsumer(info.outputPath("extra-fields"));
  try {
    await page.goto(url + "#extra-fields");
    const input = (name: string) => page.getByRole("textbox", { name, exact: true });
    const values = () =>
      page
        .locator("form")
        .evaluate((form: HTMLFormElement) => Array.from(new FormData(form).entries()));
    const secret = page.getByLabel("Secret", { exact: true });
    const show = page.getByRole("button", { name: "Show / Hide", exact: true });
    await expect(secret).toHaveAttribute("type", "password");
    await expect(show.last()).toBeDisabled();
    await expect(show.first()).toHaveText("Show");
    await show.first().click();
    await expect(secret).toHaveAttribute("type", "text");
    await expect(show.first()).toHaveText("Hide");
    await expect(show.first()).toHaveAttribute("aria-pressed", "true");
    await secret.fill("stamps");
    await expect(input("Snacks")).toBeDisabled();
    await expect(input("Fixed")).not.toBeEditable();
    await input("Drinks").fill("Soda!");
    await input("Drinks").press("Enter");
    await expect(page.getByRole("alert")).toHaveText("Letters only");
    const submit = page.getByRole("button", { name: "Save order" });
    const submitted = page.locator("output");
    await submit.click();
    await expect(submitted).toBeEmpty();
    await expect(input("Drinks")).toBeFocused();
    await input("Drinks").fill("Cola");
    await input("Drinks").press("Enter");
    const extras = input("Extras");
    await extras.press("Backspace");
    await submit.click();
    await expect(submitted).toBeEmpty();
    await expect(extras).toBeFocused();
    await extras.fill("Oats, Honey, Cinnamon");
    await extras.press("Enter");
    await expect(extras).toHaveValue("Cinnamon");
    await expect(page.getByRole("alert")).toContainText("2 tags");
    await submit.click();
    await expect(submitted).toBeEmpty();
    await expect(extras).toBeFocused();
    await extras.fill("");
    await submit.click();
    const order = async () => JSON.parse((await submitted.textContent()) || "null");
    await expect.poll(order).toEqual({
      code: "stamps",
      drink: ["Tea", "Cola"],
      fixed: ["Milk"],
      extra: ["Oats", "Honey"],
    });
    const reset = page.getByRole("button", { name: "Clear fields" });
    await reset.click();
    await expect.poll(values).toEqual([
      ["code", "stamps"],
      ["drink", "Tea"],
      ["drink", "Cola"],
      ["fixed", "Milk"],
      ["extra", "Oats"],
      ["extra", "Honey"],
    ]);
    await page.getByRole("button", { name: "Allow reset" }).click();
    await reset.click();
    await expect.poll(values).toEqual([
      ["code", "paints"],
      ["drink", "Tea"],
      ["drink", "Cola"],
      ["fixed", "Milk"],
      ["extra", "Oats"],
    ]);
    await expect(secret).toHaveAttribute("type", "password");
    await input("Drinks").press("Backspace");
    await input("Drinks").press("Backspace");
    await submit.click();
    await expect
      .poll(order)
      .toEqual({ code: "paints", drink: [], fixed: ["Milk"], extra: ["Oats"] });
  } finally {
    await server.close();
  }
});
