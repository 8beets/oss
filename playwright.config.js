import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:8765";
export default defineConfig({
  webServer: { command: "npm run dev", url: baseURL },
  use: {
    baseURL,
    permissions: ["clipboard-read", "clipboard-write"],
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  projects: [375, 1280].map((width) => ({
    name: String(width),
    use: { viewport: { width, height: 820 } },
  })),
});
