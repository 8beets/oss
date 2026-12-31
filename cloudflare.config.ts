import { defineConfig } from "cf/config";

// Each site is its own Worker. `cf deploy --mode projects` deploys projects.8beets.com.
const workers = {
  oss: { name: "8beets-oss", domains: ["oss.8beets.com"] },
  projects: { name: "8beets-projects", domains: ["projects.8beets.com"] },
};

export default defineConfig({
  worker: ({ mode }) => ({
    ...workers[mode === "projects" ? "projects" : "oss"],
    compatibilityDate: "2026-12-01",
    workersDev: false,
    previewUrls: true,
  }),
});
