import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DatePicker } from "crayons.css";

function render(props) {
  return renderToStaticMarkup(
    createElement(DatePicker, { label: "Show date", name: "show", ...props }),
  );
}

test("the initial date is a strict Gregorian day, including leap centuries and early years", () => {
  for (const value of ["0001-01-01", "0099-12-31", "1970-01-01", "2000-02-29", "9999-12-31"]) {
    assert.ok(render({ value }).includes('value="' + value + '"'), value);
  }
  for (const value of [
    "0000-01-01",
    "1900-02-29",
    "2024-02-30",
    "2100-02-29",
    "2024-13-01",
    "2024-2-29",
    "2024-02-29T12:00Z",
    "2024-02-29 ",
  ]) {
    const html = render({ value });
    assert.match(html, /<input[^>]*value=""/, value);
    assert.match(html, /Choose a date/, value);
  }
});

test("SSR renders the localized trigger and an ISO form field without mounting a dialog", () => {
  const day = "2024-02-29";
  const html = render({ defaultValue: day, min: day, max: day, locale: "fr-FR", form: "tour" });
  const input = html.match(/<input[^>]*>/)?.[0] ?? "";
  assert.match(input, /form="tour"/);
  assert.match(input, /name="show"/);
  assert.match(input, /value="2024-02-29"/);
  assert.match(html, /29 févr\.? 2024/);
  assert.doesNotMatch(html, /role="dialog"/);
  assert.match(render({ value: day, locale: "not a locale" }), /Feb 29, 2024/);
  assert.match(render({ value: day, min: "2024-03-01" }), /<input[^>]*value=""/);
  assert.match(render({ min: "2024-03-01", max: day }), /<button[^>]*disabled=""/);
});
