import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import oss from "./src/sites/oss.js";
import projects from "./src/sites/projects.js";

// `--mode projects` builds projects.8beets.com. Any other mode builds oss.8beets.com.
export default defineConfig(({ mode }) => {
  const name = mode === "projects" ? "projects" : "oss";
  const site = { oss, projects }[name];
  const values: Record<string, string> = {
    ...site.theme,
    title: site.title,
    intro: site.intro,
    footer: site.footer,
    columns: String(site.columns),
    nav: site.nav.map((a) => `<a href="${a.href}">${a.text}</a>`).join(""),
  };
  return {
    plugins: [
      cloudflare(),
      {
        name: "site-html",
        transformIndexHtml: (html) =>
          html.replace(/%(\w+)%/g, (match, key) => values[key] ?? match),
      },
    ],
    resolve: {
      alias: {
        "#site": fileURLToPath(
          new URL(`./src/sites/${name}.js`, import.meta.url),
        ),
      },
    },
    server: { host: "127.0.0.1", port: 8765, strictPort: true },
  };
});
