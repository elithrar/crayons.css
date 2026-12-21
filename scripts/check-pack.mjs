import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { posix } from "node:path";

// Read npm's dry-run manifest. Every generated module must have a source, a
// declaration and a JS file. Examples, recordings and dev files stay out.
const [manifest] = JSON.parse(readFileSync(0, "utf8"));
const expected = new Set(["README.md", "LICENSE", "styles.css", "styles.d.ts", "package.json"]);
for (const source of readdirSync("src", { recursive: true })) {
  if (!/\.tsx?$/.test(source)) continue;
  const path = posix.join("dist", source.replaceAll("\\", "/").replace(/\.tsx?$/, ""));
  expected.add(path + ".js");
  expected.add(path + ".d.ts");
}
for (const [directory, extension] of [
  ["styles", ".css"],
  ["assets", ".webp"],
]) {
  for (const file of readdirSync(directory)) {
    if (file.endsWith(extension)) expected.add(directory + "/" + file);
  }
}
assert.deepEqual(new Set(manifest.files.map((file) => file.path)), expected);
console.log("Verified", manifest.entryCount, "files in", manifest.name, manifest.version);
