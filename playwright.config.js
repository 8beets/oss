import { defineConfig } from "@playwright/test";

const sites = {
  oss: "http://127.0.0.1:8765",
  projects: "http://127.0.0.1:8766",
};
export default defineConfig({
  webServer: [
    { command: "vite", url: sites.oss },
    { command: "vite --mode projects --port 8766", url: sites.projects },
  ],
  use: {
    permissions: ["clipboard-read", "clipboard-write"],
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  projects: Object.entries(sites).flatMap(([site, baseURL]) =>
    [375, 1280].map((width) => ({
      name: `${site}-${width}`,
      testMatch: `${site}.spec.js`,
      use: { baseURL, viewport: { width, height: 820 } },
    })),
  ),
});
