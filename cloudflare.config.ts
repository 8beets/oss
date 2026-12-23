import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "8beets-oss",
    compatibilityDate: "2026-12-01",
    domains: ["oss.8beets.com"],
    workersDev: false,
    previewUrls: true,
  },
});
