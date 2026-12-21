import assert from "node:assert/strict";
import { resolve } from "node:path";
import { test } from "node:test";
import { gzipSync } from "node:zlib";
import { build, normalizePath } from "vite";

// Bundle a one-line app against the public exports. React is provided by the
// host, and the separately imported stylesheet is the same in every case.
async function bundle(component, from) {
  const entry = normalizePath(resolve("test/consumer-entry.js"));
  const result = await build({
    configFile: false,
    logLevel: "error",
    plugins: [
      {
        name: "consumer-entry",
        resolveId(id) {
          if (id === entry) return id;
        },
        load(id) {
          if (id === entry) return `export { ${component} } from "${from}";`;
        },
      },
    ],
    build: {
      write: false,
      rolldownOptions: {
        input: entry,
        external: [/^react(?:-dom)?(?:\/.*)?$/],
        preserveEntrySignatures: "strict",
      },
    },
  });
  const chunks = result.output.filter((item) => item.type === "chunk");
  assert.ok(
    chunks.some((chunk) => chunk.exports.includes(component)),
    component,
  );
  const code = chunks.map((chunk) => chunk.code).join("\n");
  const modules = chunks.flatMap((chunk) => chunk.moduleIds.map(normalizePath));
  return { bytes: gzipSync(code).byteLength, modules };
}

test("named imports tree-shake as well as direct component imports", async (t) => {
  const components = {
    Button: "button",
    Icon: "icon",
    CopyButton: "code",
    Slider: "slider",
    Menu: "menu",
    AudioPlayer: "audio-player",
    AvatarPortrait: "avatar-portrait",
    AvatarBuilder: "avatar-builder",
  };
  for (const [name, path] of Object.entries(components)) {
    const root = await bundle(name, "crayons.css");
    const direct = await bundle(name, "crayons.css/components/" + path);
    t.diagnostic(`${name} gzip bytes, root ${root.bytes}, direct ${direct.bytes}`);
    // As in greyUI, allow small gzip variations from module order and minification.
    const slack = Math.max(128, Math.ceil(direct.bytes * 0.02));
    assert.ok(root.bytes <= direct.bytes + slack, name + " pulled in extra code through the root");
    const editor = root.modules.some((id) => id.endsWith("/components/avatar-builder.js"));
    assert.equal(editor, name === "AvatarBuilder", name + " editor inclusion");
    const artwork = root.modules.some((id) => id.endsWith("/avatar/portrait.js"));
    assert.equal(artwork, name.startsWith("Avatar"), name + " portrait inclusion");
    const player = root.modules.some((id) => id.endsWith("/components/audio-player.js"));
    assert.equal(player, name === "AudioPlayer", name + " audio player inclusion");
  }
});
