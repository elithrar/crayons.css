import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "crayons",
    compatibilityDate: "2026-12-20",
    entrypoint: "./docs/radio-worker.mjs",
    assets: { runWorkerFirst: ["/radio/*"] },
    env: { ASSETS: bindings.assets() },
    domains: ["crayons.questionable.services"],
    workersDev: false,
    previewUrls: false,
    observability: { enabled: true, traces: { enabled: true } },
  },
});
