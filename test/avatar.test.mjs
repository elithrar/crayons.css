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
    brows: "toString",
    hair: "__proto__",
    skinTone: "constructor",
    shirt: '"><script>alert(1)</script>',
    glasses: null,
    background: ["blue"],
  };
  assert.equal(artwork(value), artwork({ eyes: "wink" }));
  assert.notEqual(artwork(value), artwork());
});

test("saved faces keep their original expression until a brow style is selected", () => {
  for (const eyes of Object.keys(choices.eyes)) {
    const saved = { eyes, face: "oval", hair: "bob", hairColor: "ginger" };
    assert.equal(artwork(saved), artwork({ ...saved, brows: "natural" }));
    const variants = Object.keys(choices.brows).map((brows) => artwork({ ...saved, brows }));
    assert.equal(new Set(variants).size, Object.keys(choices.brows).length, eyes);
  }
});

function layer(svg, id, next) {
  const start = svg.indexOf(`<g id="${id}">`);
  const end = svg.indexOf(`<g id="${next}">`);
  assert.ok(start >= 0 && end > start, id);
  return svg.slice(start, end);
}

test("a full beard follows each jaw and leaves the mouth drawing alone", () => {
  const beards = new Set();
  for (const face of Object.keys(choices.face)) {
    const value = { face, mouth: "fangs" };
    const svg = artwork({ ...value, beard: "full" });
    assert.equal(layer(svg, "mouth", "glasses"), layer(artwork(value), "mouth", "glasses"));
    beards.add(layer(svg, "beard", "nose"));
  }
  assert.equal(beards.size, Object.keys(choices.face).length);
});

test("an untouched editor is deterministic, including its preview and initial controls", () => {
  const props = { defaultValue: { hair: "braids", background: "orange" } };
  const render = () => renderToStaticMarkup(createElement(AvatarBuilder, props));
  const html = render();
  assert.equal(render(), html);
  assert.ok(html.includes(encodeURIComponent(artwork(props.defaultValue))));
  assert.doesNotMatch(html, /data-sketch-in/);
});
