import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import { CodeBlock, CopyButton } from "crayons.css";

test("the README quick start matches the running example", () => {
  const readme = readFileSync("README.md", "utf8");
  const example = readFileSync("docs/examples/Amp.tsx", "utf8").trim();
  assert.ok(readme.includes(example));
});

test("code preserves whitespace and treats markup as text", () => {
  const source = "  <Button>Play & pause</Button>\n";
  const block = render(h(CodeBlock, { source, language: "tsx", color: "purple" }));
  assert.ok(block.includes("<code>  &lt;Button&gt;Play &amp; pause&lt;/Button&gt;\n</code>"));
  assert.match(block, /aria-label="tsx"/);
  assert.match(block, /<button[^>]*data-crayon="purple"/);
  const plain = render(h(CodeBlock, { source, copyButtonProps: false }));
  assert.doesNotMatch(plain, /<button|cr-code-heading/);
});

test("copy buttons render without a browser and never submit a form", () => {
  const html = render(h(CopyButton, { text: "hello", label: "Copy greeting" }));
  assert.match(html, /type="button"/);
  assert.match(html, /Copy greeting/);
  assert.doesNotMatch(html, /hello/);
});
