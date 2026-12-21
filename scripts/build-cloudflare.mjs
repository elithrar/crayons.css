import { copyFile, mkdir } from "node:fs/promises";
import { basename, join } from "node:path";
import {
  cleanBuildOutputDir,
  getWorkerBundleDir,
  writeAssets,
  writeRootConfig,
  writeWorkerConfig,
} from "@cloudflare/build-output-utils";
import config from "../cloudflare.config.ts";
const { worker } = config;

// Astro has already built the site. The range handler is one native ES module.
const root = process.cwd();
const bundle = getWorkerBundleDir(root);
const mainModule = basename(worker.entrypoint);
await cleanBuildOutputDir(root);
await writeRootConfig({ root, buildContext: { isPreview: false } });
await writeAssets({ root, sourceDirectory: join(root, "docs/dist") });
await mkdir(bundle, { recursive: true });
await copyFile(worker.entrypoint, join(bundle, mainModule));
await writeWorkerConfig({
  root,
  config: worker,
  manifest: { type: "complete", mainModule, modules: { [mainModule]: { type: "esm" } } },
});
