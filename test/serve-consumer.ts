import react from "@vitejs/plugin-react";
import { build, preview, type InlineConfig } from "vite";

// A separate app imports the packaged entry points. The docs use source aliases.
export async function serveConsumer(outDir: string) {
  const options: InlineConfig = {
    root: "test/consumer",
    configFile: false,
    logLevel: "error",
    plugins: [react()],
    build: { outDir },
    preview: { host: "127.0.0.1", port: 0 },
  };
  await build(options);
  const server = await preview(options);
  const url = server.resolvedUrls?.local[0];
  if (!url) {
    await server.close();
    throw new Error("Vite did not start the test consumer.");
  }
  return { server, url };
}
