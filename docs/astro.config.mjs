import react from "@astrojs/react";
import { defineConfig } from "astro/config";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { recordingURL, song, tunes } from "./radio.ts";

// Static files give the dev server byte-range support for seeking, just like preview.
/** @type {import("astro").AstroIntegration} */
const radio = {
  name: "crayons-radio",
  hooks: {
    "astro:config:setup": async ({ config, command }) => {
      if (command !== "dev" && command !== "build") return;
      await mkdir(new URL("radio/", config.publicDir), { recursive: true });
      for (const index of tunes.keys()) {
        const wav = new Uint8Array(await song(index).arrayBuffer());
        await writeFile(new URL(recordingURL(index), config.publicDir), wav);
      }
    },
  },
};

export default defineConfig({
  site: "https://crayons.questionable.services",
  integrations: [react(), radio],
  devToolbar: { enabled: false },
  vite: {
    resolve: {
      // Edit the library and see the result in Astro without rebuilding dist.
      alias: [
        {
          find: /^crayons\.css$/,
          replacement: fileURLToPath(new URL("../src/index.ts", import.meta.url)),
        },
      ],
    },
  },
});
