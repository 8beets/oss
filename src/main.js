const projects = [
  [
    "feedkit",
    "Feedkit",
    "TypeScript",
    "Parse RSS, Atom and JSON feeds, discover subscriptions and work with OPML.",
    "#ffa563",
    "M3 4a17 17 0 0 1 17 17M3 11a10 10 0 0 1 10 10M5 19h.1",
    "Parse your first RSS feed",
    "Install the package and run the example in a TypeScript module. Pass the feed URL so relative links resolve correctly.",
    `npm install @8beets/feedkit

import { parseFeed } from "@8beets/feedkit"
const xml = "<rss><channel><item><title>Hello</title></item></channel></rss>"
const feed = parseFeed(xml, "https://example.org/rss")
console.log(feed.kind, feed.items[0].title)`,
    "Expect rss Hello. For live feeds, limit response size before parsing and sanitize HTML before displaying it.",
  ],
  [
    "jsonapi-hono",
    "JSON:API Hono",
    "TypeScript",
    "Serve JSON:API responses and consistent error documents from Hono routes.",
    "#bf99ff",
    "M9 3H6V9L3 12L6 15V21H9M15 3H18V9L21 12L18 15V21H15",
    "Convert a Hono error to JSON:API",
    "Install the dependencies, then add this route to a new application module.",
    `npm install @8beets/jsonapi-hono hono @hono/zod-openapi zod

import { Hono } from "hono"
import { jsonApi } from "@8beets/jsonapi-hono"
const app = new Hono()
app.use("*", jsonApi())
app.get("/legacy", c => c.json({ error: "Gone", code: "gone" }, 410))
export default app`,
    "Request /legacy with Accept set to application/vnd.api+json. Check for HTTP 410 and an errors array containing the code GONE.",
  ],
  [
    "jsonapi-kotlin",
    "JSON:API Kotlin",
    "Kotlin",
    "Consume JSON:API resources in Kotlin Multiplatform apps with Ktor.",
    "#68d7f9",
    "M4 3H21L12 12L21 21H4ZM4 20L20 4",
    "Set up a Kotlin JVM client",
    "Add Maven Central to your repositories and put these dependencies in your JVM module’s build.gradle.kts.",
    `dependencies {
    implementation("com.8beets:jsonapi:0.4.0")
    implementation("io.ktor:ktor-client-okhttp:3.6.2")
}`,
    "Sync Gradle and run ./gradlew build. Use com.eightbeets.jsonapi for imports. For Apple targets, replace the OkHttp engine with ktor-client-darwin.",
  ],
  [
    "better-auth-sign-in",
    "Better Auth Sign-In",
    "TypeScript",
    "Add passwordless sign-in with email links, Google and optional invitations.",
    "#ff87b3",
    "M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10M12 14V17",
    "Install passwordless sign-in",
    "In a Better Auth project, install the versioned release directly from GitHub.",
    `npm install https://github.com/8beets/better-auth-sign-in/releases/download/v1.1.0/8beets-better-auth-sign-in-1.1.0.tgz`,
    "Call createSignIn on the server with your database adapter, baseURL, secret and sendMail callback. Follow the linked setup for schema and routes. Test an emailed link in a private window before enabling Google.",
  ],
  [
    "quality-report-action",
    "Quality Report",
    "GitHub Action",
    "Turn test and coverage reports into a job summary with optional quality checks.",
    "#7ce2ab",
    "M4 19V12M11 19V5M18 19V9",
    "Check line coverage in CI",
    "Configure your test runner to write Istanbul JSON summary output. Add this step after tests in the same job.",
    `- uses: 8beets/quality-report-action@v1
  with:
    coverage: coverage/coverage-summary.json
    min-lines: '90'
    blocking: 'true'`,
    "Check the Actions job summary. Coverage below 90% fails the step. Set blocking to false to report the result while you tune the threshold.",
  ],
  [
    "release-action",
    "Release Action",
    "GitHub Action",
    "Create GitHub releases from Conventional Commits and optionally publish to npm.",
    "#f2d074",
    "M3 3H12L22 13L13 22L3 12ZM8 8H8.1",
    "Automate a GitHub release",
    "In a workflow triggered by pushes to main, give the release job contents write permission. Pin the action to a reviewed commit SHA before running.",
    `steps:
  - uses: actions/checkout@v4
    with:
      fetch-depth: 0
      persist-credentials: false
  - uses: 8beets/release-action@<commit>
    with:
      npm-publish: 'false'`,
    "Use a test repository first. Push a feat: commit and check the new tag and release notes. Serialize release jobs with a concurrency group to avoid overlapping runs.",
  ],
];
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
    p = projects.find((a) => a[0] === route),
    guides = route === "guides";
  document.title = (p ? p[6] : guides ? "Guides" : "Open source") + " · 8beets";
  document
    .querySelectorAll("nav a")
    .forEach((a) =>
      a.classList.toggle(
        "active",
        a.hash === (guides || p ? "#guides" : "#projects"),
      ),
    );
  if (p) {
    page.innerHTML = `<main><article><a href="#guides">← All guides</a><small>${p[1]}</small><h2>${p[6]}</h2><p>${p[7]}</p><div id="examples"></div><p>${p[9]}</p><a href="https://github.com/8beets/${p[0]}#readme">Full documentation on GitHub ↗</a></article></main>`;
    p[8].split("\n\n").forEach((code) => {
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
    page.innerHTML = `<section><canvas id="scene" width="180" height="100"></canvas><main><small>8BEETS / DEVELOPER TOOLS</small><h1>${guides ? "Quick guides" : "Open source"}<em>.</em></h1><p>${guides ? "Pick a project and try a working example or setup guide." : "Libraries and GitHub Actions by 8beets for building APIs, reading feeds and shipping releases."}</p></main></section><main><aside><h2>${guides ? "Guides" : "Projects"}</h2><div id="filters"></div></aside><div id="grid"></div></main>`;
    draw(scene);
    ["All", "Libraries", "GitHub Actions"].forEach((label, i) => {
      let b = document.createElement("button");
      b.textContent = label;
      filters.append(b);
      b.onclick = () => {
        for (let el of filters.children) {
          el.classList.toggle("selected", el === b);
          el.setAttribute("aria-pressed", el === b);
        }
        grid.innerHTML = projects
          .filter((p) => !i || (p[2] === "GitHub Action") === (i === 2))
          .map(
            (p) =>
              `<a class="card" style="--ink:${p[4]}" href="#${p[0]}"><div class="row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${p[5]}"/></svg>→</div><h3>${guides ? p[6] : p[1]}</h3><p>${p[3]}</p><span>● ${guides ? p[1] : p[2]}</span></a>`,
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
