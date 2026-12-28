import releases from "./releases.json";

const projects = [
  {
    slug: "feedkit",
    name: "Feedkit",
    type: "TypeScript",
    description:
      "Fetch and parse RSS, Atom and JSON feeds, discover subscriptions and work with OPML.",
    color: "#ffa563",
    icon: "M3 4a17 17 0 0 1 17 17M3 11a10 10 0 0 1 10 10M5 19h.1",
    guide: "Parse your first RSS feed",
    intro:
      "Install the package and run the first example in a TypeScript module. The second one downloads a live feed on a server.",
    code: `npm install @8beets/feedkit

import { parseFeed } from "@8beets/feedkit"
const xml = "<rss><channel><item><title>Hello</title></item></channel></rss>"
const feed = parseFeed(xml, "https://example.org/rss")
console.log(feed.kind, feed.items[0].title)

import { parseFeed } from "@8beets/feedkit"
import { fetchFeed } from "@8beets/feedkit/fetch"
const res = await fetchFeed("https://github.com/8beets/feedkit/releases.atom")
const feed = parseFeed(res.text, res.url)
console.log(feed.title, feed.items.length)`,
    outcome:
      "Expect rss Hello, then the title of the live feed and its number of items. fetchFeed limits the response size and refuses private addresses. How far that protection goes depends on your runtime, so read the documentation before fetching URLs from users. Sanitize HTML before displaying it.",
  },
  {
    slug: "jsonapi-hono",
    name: "JSON:API Hono",
    type: "TypeScript",
    description:
      "Serve JSON:API responses and error documents from Hono, and read them with a small fetch client.",
    color: "#bf99ff",
    icon: "M9 3H6V9L3 12L6 15V21H9M15 3H18V9L21 12L18 15V21H15",
    guide: "Convert a Hono error to JSON:API",
    intro:
      "Install the dependencies, then add this route to a new application module. It needs Hono 5. The client in the last block works in browsers and does not need Hono.",
    code: `npm install @8beets/jsonapi-hono hono @hono/zod-openapi zod

import { Hono } from "hono"
import { jsonApi } from "@8beets/jsonapi-hono"
const app = new Hono()
app.use("*", jsonApi())
app.get("/legacy", c => c.json({ error: "Gone", code: "gone" }, 410))
export default app

import { createClient, JsonApiError } from "@8beets/jsonapi-hono/client"
const api = createClient({ baseUrl: "http://localhost:3000" })
try {
  await api.get("legacy")
} catch (e) {
  if (!(e instanceof JsonApiError)) throw e
  console.log(e.status, e.hasCode("GONE"))
}`,
    outcome:
      "Request /legacy with Accept set to application/vnd.api+json. Check for HTTP 410 and an errors array containing the code GONE. With baseUrl set to your server's address, the client prints 410 true.",
  },
  {
    slug: "jsonapi-kotlin",
    name: "JSON:API Kotlin",
    type: "Kotlin",
    description:
      "Consume JSON:API resources in Kotlin Multiplatform apps with Ktor.",
    color: "#68d7f9",
    icon: "M4 3H21L12 12L21 21H4ZM4 20L20 4",
    guide: "Set up a Kotlin JVM client",
    intro:
      "Apply the Kotlin serialization plugin, add Maven Central to your repositories and put these dependencies in your JVM module’s build.gradle.kts. Then describe a resource and read it.",
    code: `dependencies {
    implementation("com.8beets:jsonapi:${releases["jsonapi-kotlin"].version}")
    implementation("io.ktor:ktor-client-okhttp:3.6.2")
}

import com.eightbeets.jsonapi.*
import kotlinx.serialization.Serializable
@Serializable
data class Article(val title: String, val views: Int = 0)
suspend fun main() {
    JsonApiClient("https://example.org/api").use { client ->
        val articles = client.endpoint<Article>("articles")
        println(articles.find("1").attributes.title)
        articles.list { sort(Article::views, Direction.Descending) }
            .collect { println(it.attributes.title) }
    }
}`,
    outcome:
      "Sync Gradle and run ./gradlew build. Replace the example URL and resource with those of your own JSON:API server before running it. For Apple targets, replace the OkHttp engine with ktor-client-darwin.",
  },
  {
    slug: "better-auth-sign-in",
    name: "Better Auth Sign-In",
    type: "TypeScript",
    description:
      "Add passwordless sign-in with email links, Google and optional invitations.",
    color: "#ff87b3",
    icon: "M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10M12 14V17",
    guide: "Send a passwordless sign-in link",
    intro:
      "Install the versioned release directly from GitHub, since the package is not on npm. Save the example as sign-in.mjs and run it with Node.js. It keeps users in memory and prints the email instead of sending it.",
    code: `npm install https://github.com/8beets/better-auth-sign-in/releases/download/v${releases["better-auth-sign-in"].version}/8beets-better-auth-sign-in-${releases["better-auth-sign-in"].version}.tgz

import { memoryAdapter } from "better-auth/adapters/memory"
import { createSignIn } from "@8beets/better-auth-sign-in"
const baseURL = "http://localhost:3000"
const auth = createSignIn({
  appName: "Example",
  baseURL,
  secret: "replace-with-32-or-more-random-characters",
  database: memoryAdapter({ user: [], session: [], account: [], verification: [] }),
  generateId: () => crypto.randomUUID(),
  sendMail: async mail => console.log(mail.to, mail.text),
  deletion: { removes: "your notes" },
})
const response = await auth.handler(new Request(baseURL + "/api/auth/sign-in/magic-link", {
  method: "POST",
  headers: { "Content-Type": "application/json", Origin: baseURL },
  body: JSON.stringify({ email: "ada@example.com" }),
}))
console.log(response.status)`,
    outcome:
      "Expect an email with a link that works once for 15 minutes, then 200. A warning about the client IP is normal here. In your site, use your database adapter and a secret from the environment, serve auth.handler under /api/auth and set ipHeader. Call deleteExpired(auth) on a schedule to remove expired sessions and links.",
  },
  {
    slug: "quality-report-action",
    name: "Quality Report",
    type: "GitHub Action",
    description:
      "Turn test and coverage reports into a job summary with optional quality checks.",
    color: "#7ce2ab",
    icon: "M4 19V12M11 19V5M18 19V9",
    guide: "Check line coverage in CI",
    intro:
      "Configure your test runner to write Istanbul JSON summary output. Add the first step after tests in the same job. For an npm library tested with Vitest, use the second block after the build instead. It takes the minimums from vitest.config.ts.",
    code: `- uses: 8beets/quality-report-action@v1
  with:
    coverage: coverage/coverage-summary.json
    min-lines: '90'
    blocking: 'true'

- id: inputs
  uses: 8beets/quality-report-action/npm@v1
  with:
    name: Library
- uses: 8beets/quality-report-action@v1
  with:
    components: \${{ steps.inputs.outputs.components }}
    blocking: 'true'`,
    outcome:
      "Check the Actions job summary. Coverage below the minimum fails the step. Set blocking to false to report the result while you tune the threshold. Pin the action to a reviewed commit SHA for production.",
  },
  {
    slug: "release-action",
    name: "Release Action",
    type: "GitHub Action",
    description:
      "Create GitHub releases from Conventional Commits and optionally publish to npm.",
    color: "#f2d074",
    icon: "M3 3H12L22 13L13 22L3 12ZM8 8H8.1",
    guide: "Automate a GitHub release",
    intro: `Save the first block as .github/workflows/release.yml. The second one is a separate workflow that checks pull request titles, which matter when you squash. Both pin the action to the commit of v${releases["release-action"].version}.`,
    code: `name: Release
on:
  push:
    branches: [main]
permissions: {}
concurrency:
  group: release-main
  cancel-in-progress: false
jobs:
  release:
    runs-on: ubuntu-latest
    permissions:
      contents: write
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          fetch-depth: 0
          persist-credentials: false
      - uses: 8beets/release-action@${releases["release-action"].commit} # v${releases["release-action"].version}

name: PR title
on:
  pull_request:
    types: [opened, edited, reopened, synchronize]
permissions: {}
jobs:
  title:
    runs-on: ubuntu-latest
    steps:
      - uses: 8beets/release-action/pr-title@${releases["release-action"].commit} # v${releases["release-action"].version}`,
    outcome:
      "Use a test repository first. Push a feat: commit and check the new tag and release notes. Without an earlier v* tag, the first release is 1.0.0. To publish to npm as well, set npm-publish to true and follow the linked trusted publishing setup.",
  },
  {
    slug: "urbanlabs",
    name: "UrbanLabs",
    type: "App",
    site: "https://urbanlabs.fyi",
    description:
      "Find affordable in-person courses and workshops from local community organizations in Spanish cities.",
    color: "#8fb4ff",
    icon: "M12 21C7 15 5 12 5 9A7 7 0 0 1 19 9C19 12 17 15 12 21ZM12 9H12.1",
    guide: "Run the course directory locally",
    intro:
      "Use Node.js 26. These commands start the site with sample courses from the test fixtures and need no Cloudflare account.",
    code: `git clone https://github.com/8beets/urbanlabs.git
cd urbanlabs
npm ci
npm run db:types
npm run snapshot:fixture
URBANLABS_SNAPSHOT=.cache/e2e-snapshot.json npm run dev`,
    outcome:
      "Open http://127.0.0.1:4321/es/ for Spanish or /ca/ for Catalan. To show real courses, follow the linked setup to import an approved source. Docker Compose is available too.",
  },
  {
    slug: "annamo",
    owner: "theletterf",
    name: "Annamo",
    type: "Contribution",
    site: "https://bike-through-barcelona.algernon.workers.dev/",
    description:
      "Ride, walk and drive through real cities in your browser, in a 3D engine built from open data.",
    color: "#ff8f70",
    icon: "M3 21V10H9V21M9 21V4H15V21M15 21V13H21V21M2 21H22",
    guide: "Ride through Barcelona in your browser",
    intro:
      "Annamo is a project by theletterf that 8beets contributes to. Clone it and start its first city, SimBarna. The download is several hundred megabytes because it includes the city.",
    code: `git clone --depth 1 https://github.com/theletterf/annamo.git
cd annamo
npm install
npm run dev

CITY=roma npm run dev`,
    outcome:
      "Open http://localhost:5173 and press Start. The second command runs SimRoma, the Rome game, instead. The code is under the MIT license, while maps, photographs and models have their own terms, listed in ASSETS.md.",
  },
];
const filters = {
  All: () => true,
  Libraries: (p) => ["TypeScript", "Kotlin"].includes(p.type),
  "GitHub Actions": (p) => p.type === "GitHub Action",
  Apps: (p) => p.type === "App",
  Contributions: (p) => p.type === "Contribution",
};
const version = (p) => releases[p.slug]?.version;
const repository = (p) => `https://github.com/${p.owner ?? "8beets"}/${p.slug}`;
const link = (href, text) => `<a href="${href}">${text} ↗</a>`;
function draw(c) {
  const g = c.getContext("2d"),
    big = c.width > 50;
  if (big) {
    let seed = 42,
      rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 120; i++) {
      let x = ~~(rand() * 180),
        y = ~~(rand() * 85);
      g.fillStyle = ["#773457", "#ff9ebc", "#ad557d"][i % 3];
      g.fillRect(x, y, 1, 1);
      if (i % 11 === 0) {
        g.fillRect(x - 1, y, 3, 1);
        g.fillRect(x, y - 1, 1, 3);
      }
    }
    for (let k = 0; k < 4; k++)
      for (let x = 0; x < 180; x += 2) {
        let y =
          ~~(
            (69 +
              k * 9 +
              7 * Math.sin(x / 15 + k * 3) +
              4 * Math.cos(x / 8) +
              rand() * 3) /
            2
          ) * 2;
        g.fillStyle = ["#47203b", "#381933", "#29162a", "#1a131f"][k];
        g.fillRect(x, y, 2, 100);
      }
    g.translate(66, 10);
    g.scale(3, 3);
  } else g.scale(1.25, 1.25);
  const sprite = [
    "...........aaa",
    "...aaa....abbba...aaa",
    "..abbbba..acbba.aabbba",
    "..abccbbbaacbbaabccbaa",
    "...abbccbaaabaabbbbaa",
    "....aaaaacaaacaaaa",
    ".........acaca",
    "......dddddcdddd",
    "....ddeeefffffeed",
    "...deffggfffffffed",
    "..deffggffffffffeed",
    "..defggfffffffffeed",
    "..deffffffffffffeed",
    "..deffffffffffeeeed",
    "...deffffffeeeeeed",
    "...ddeeeeeeeeeeedd",
    "....dddeeeeeeeddd",
    "......dddddeedd",
    ".........ddedd",
    "..........ded",
    "..........dd",
    "...........d",
    "............d",
  ];
  sprite.forEach((s, y) =>
    [...s].forEach((v, x) => {
      if (v !== ".") {
        g.fillStyle = {
          a: "#277f61",
          b: "#61d785",
          c: "#bcf68c",
          d: "#90134e",
          e: "#da185c",
          f: "#ff487e",
          g: "#ffaac2",
        }[v];
        g.fillRect(x + 1, y + 1, 1, 1);
      }
    }),
  );
}
draw(logo);
function render() {
  const route = location.hash.slice(1),
    p = projects.find((a) => a.slug === route),
    guides = route === "guides";
  document.title =
    (p ? p.guide : guides ? "Guides" : "Open source") + " · 8beets";
  document
    .querySelectorAll("nav a")
    .forEach((a) =>
      a.classList.toggle(
        "active",
        a.hash === (guides || p ? "#guides" : "#projects"),
      ),
    );
  if (p) {
    const links = [
      link(`${repository(p)}#readme`, "Full documentation on GitHub"),
      version(p) &&
        link(
          `${repository(p)}/releases/tag/v${version(p)}`,
          `Release notes for v${version(p)}`,
        ),
      p.site && link(p.site, "Try it online"),
    ].filter(Boolean);
    page.innerHTML = `<main><article><a href="#guides">← All guides</a><small>${p.name}</small><h2>${p.guide}</h2><p>${p.intro}</p><div id="examples"></div><p>${p.outcome}</p>${links.join("")}</article></main>`;
    p.code.split("\n\n").forEach((code) => {
      let pre = document.createElement("pre"),
        b = document.createElement("button");
      pre.textContent = code;
      b.textContent = "Copy code";
      b.onclick = async () => {
        try {
          await navigator.clipboard.writeText(code);
          b.textContent = "Copied";
        } catch {
          getSelection().selectAllChildren(pre);
          b.textContent = "Selected";
        }
      };
      examples.append(pre, b);
    });
  } else {
    page.innerHTML = `<section><canvas id="scene" width="180" height="100"></canvas><main><small>8BEETS / DEVELOPER TOOLS</small><h1>${guides ? "Quick guides" : "Open source"}<em>.</em></h1><p>${guides ? "Pick a project and try a working example or setup guide." : "Libraries, GitHub Actions and apps by 8beets, plus open source projects we contribute to."}</p></main></section><main><aside><h2>${guides ? "Guides" : "Projects"}</h2><div id="tabs"></div></aside><div id="grid"></div></main>`;
    draw(scene);
    Object.entries(filters).forEach(([label, matches], i) => {
      let b = document.createElement("button");
      b.textContent = label;
      tabs.append(b);
      b.onclick = () => {
        for (let el of tabs.children) {
          el.classList.toggle("selected", el === b);
          el.setAttribute("aria-pressed", el === b);
        }
        grid.innerHTML = projects
          .filter(matches)
          .map(
            (p) =>
              `<a class="card" style="--ink:${p.color}" href="#${p.slug}"><div class="row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${p.icon}"/></svg>→</div><h3>${guides ? p.guide : p.name}</h3><p>${p.description}</p><span>● ${guides ? p.name : [p.type, version(p) && `v${version(p)}`, p.owner && `by ${p.owner}`].filter(Boolean).join(" · ")}</span></a>`,
          )
          .join("");
      };
      if (!i) b.click();
    });
  }
  scrollTo(0, 0);
}
onhashchange = render;
render();
