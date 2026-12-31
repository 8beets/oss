// Writes the latest release of every project in src/releases.json back to that file.
import { readFile, writeFile } from "node:fs/promises";

const file = new URL("../src/releases.json", import.meta.url);
const headers = { "User-Agent": "8beets-showcase" };
if (process.env.GITHUB_TOKEN)
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function github(path, accept = "application/vnd.github+json") {
  const res = await fetch(`https://api.github.com/repos/8beets/${path}`, {
    headers: { ...headers, Accept: accept },
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status} for ${path}`);
  return res.text();
}

// Guides that pin a version link to these files, which are uploaded after the release.
const artifacts = {
  "jsonapi-kotlin": (v) =>
    `https://repo1.maven.org/maven2/com/8beets/jsonapi/${v}/jsonapi-${v}.pom`,
  "better-auth-sign-in": (v) =>
    `https://github.com/8beets/better-auth-sign-in/releases/download/v${v}/8beets-better-auth-sign-in-${v}.tgz`,
};

async function published(slug, version) {
  const url = artifacts[slug]?.(version);
  if (!url) return true;
  const res = await fetch(url, { method: "HEAD" });
  if (res.ok) return true;
  if (res.status === 404) return false;
  throw new Error(`${url} answered ${res.status}`);
}

const releases = JSON.parse(await readFile(file, "utf8"));
for (const [slug, current] of Object.entries(releases)) {
  const { tag_name: tag } = JSON.parse(await github(`${slug}/releases/latest`));
  // The version ends up in HTML and in commands that people copy.
  if (!/^v\d+\.\d+\.\d+$/.test(tag))
    throw new Error(`Unexpected ${slug} release tag: ${tag}`);
  const version = tag.slice(1);
  if (version === current.version) continue;
  if (!(await published(slug, version))) {
    console.log(`${slug} ${version} is not published yet`);
    continue;
  }
  const commit = await github(
    `${slug}/commits/${tag}`,
    "application/vnd.github.sha",
  );
  releases[slug] = { version, commit };
  console.log(`${slug} ${current.version} -> ${version}`);
}
await writeFile(file, `${JSON.stringify(releases, null, 2)}\n`);
