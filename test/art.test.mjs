import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { colors, iconNames, stickerNames } from "crayons.css";

const read = (path) => readFileSync(path, "utf8");

function luminance(hex) {
  assert.match(hex, /^#[0-9a-f]{6}$/i);
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)
    .map((pair) => {
      const value = parseInt(pair, 16) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
  return r * 0.2126 + g * 0.7152 + b * 0.0722;
}

function contrast(a, b) {
  const x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

test("all named crayons have legible text and distinct transport icons", () => {
  const css = read("styles/palette.css");
  const blocks = [...css.matchAll(/(:root|\[data-crayon="(\w+)"\])\s*\{([^}]+)\}/g)];
  const names = blocks.map((match) => match[2] ?? "default");
  assert.deepEqual(names, ["default", ...colors]);
  for (const [index, block] of blocks.entries()) {
    const value = Object.fromEntries(
      [...block[3].matchAll(/--cr-([a-z-]+):\s*(#[0-9a-f]{6}|var\(--cr-ink\))/gi)].map(
        ([, token, color]) => [token, color],
      ),
    );
    const ink = css.match(/--cr-ink:\s*(#[0-9a-f]{6})/i)[1];
    const paper = css.match(/--cr-paper:\s*(#[0-9a-f]{6})/i)[1];
    const onPaint = value["on-paint"] === "var(--cr-ink)" ? ink : value["on-paint"];
    assert.ok(contrast(ink, value.fill) >= 4.5, names[index] + " text");
    assert.ok(contrast(paper, value.accent) >= 4.5, names[index] + " links");
    assert.ok(contrast(onPaint, value.paint) >= 3, names[index] + " symbols");
  }
});

test("every shipped illustration has a unique address in its atlas", () => {
  const css = read("styles/atlas.css");
  const entries = [
    ...css.matchAll(/\[data-(icon|sticker)="([^"]+)"\]\s*\{\s*--cr-position:\s*([^;]+);/g),
  ];
  for (const [kind, names] of [
    ["icon", iconNames],
    ["sticker", stickerNames],
  ]) {
    const matches = entries.filter(([, type]) => type === kind);
    assert.deepEqual(
      matches.map((match) => match[2]),
      names,
    );
    assert.equal(new Set(matches.map((match) => match[3])).size, names.length);
    assert.equal(new Set(names).size, names.length);
  }
});

test("the stylesheet references every texture and resolves each local font", () => {
  const root = read("styles.css");
  const imports = [...root.matchAll(/@import\s+"([^"]+)"/g)].map((match) => match[1]);
  const files = imports.filter((name) => name.startsWith("./styles/"));
  assert.deepEqual(
    files.slice().sort(),
    readdirSync("styles")
      .map((file) => "./styles/" + file)
      .sort(),
  );
  for (const sheet of imports) {
    assert.match(import.meta.resolve(sheet.startsWith("./") ? "." + sheet : sheet), /^file:/);
  }
  const css = files.map(read).join("\n");
  assert.doesNotMatch(css, /https?:\/\//);
  const urls = new Set(
    [...css.matchAll(/url\("\.\.\/assets\/([^"]+)"\)/g)].map((match) => match[1]),
  );
  assert.deepEqual(urls, new Set(readdirSync("assets")));
  for (const file of urls) {
    const bytes = readFileSync(new URL(import.meta.resolve("crayons.css/assets/" + file)));
    assert.equal(bytes.toString("ascii", 0, 4), "RIFF");
    assert.equal(bytes.readUInt32LE(4), bytes.length - 8);
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
  }
});
