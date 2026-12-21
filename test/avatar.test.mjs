import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AvatarBuilder, AvatarPortrait } from "crayons.css";
import { choices } from "../dist/avatar/design.js";

function artwork(value) {
  const markup = renderToStaticMarkup(createElement(AvatarPortrait, { value, alt: "Lou" }));
  const [, encoded] = markup.match(/<img [^>]*src="data:image\/svg\+xml;charset=utf-8,([^"]+)"/);
  return decodeURIComponent(encoded);
}

test("every avatar choice produces distinct, self-contained vector artwork", () => {
  for (const [key, options] of Object.entries(choices)) {
    const drawings = new Set();
    for (const option of Object.keys(options)) {
      const svg = artwork({ [key]: option });
      assert.match(svg, /width="1024" height="1024" viewBox="0 0 400 400"/);
      assert.match(svg, /<path /);
      assert.doesNotMatch(svg, /NaN|undefined|<image|<script|<foreignObject|href=|url\((?!#)/i);
      drawings.add(svg);
    }
    assert.equal(drawings.size, Object.keys(options).length, key);
  }
});

test("invalid stored choices fall back individually and cannot add markup to SVG", () => {
  const value = {
    eyes: "wink",
    hair: "__proto__",
    skinTone: "constructor",
    shirt: '"><script>alert(1)</script>',
    glasses: null,
    background: ["blue"],
  };
  assert.equal(artwork(value), artwork({ eyes: "wink" }));
  assert.notEqual(artwork(value), artwork());
});

test("an untouched editor is deterministic, including its preview and initial controls", () => {
  const props = { defaultValue: { hair: "braids", background: "orange" } };
  const render = () => renderToStaticMarkup(createElement(AvatarBuilder, props));
  const html = render();
  assert.equal(render(), html);
  assert.ok(html.includes(encodeURIComponent(artwork(props.defaultValue))));
  assert.doesNotMatch(html, /data-sketch-in/);
});
