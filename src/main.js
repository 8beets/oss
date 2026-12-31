// Vite resolves #site to the catalog of the site being built. See vite.config.ts.
import site from "#site";

const { projects, theme } = site;
const repository = (p) =>
  `https://github.com/${p.repo ?? `${p.owner ?? "8beets"}/${p.slug}`}`;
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
      g.fillStyle = theme.stars[i % 3];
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
        g.fillStyle = theme.hills[k];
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
          d: theme.beet[0],
          e: theme.beet[1],
          f: theme.beet[2],
          g: theme.beet[3],
        }[v];
        g.fillRect(x + 1, y + 1, 1, 1);
      }
    }),
  );
}
draw(logo);
function projectLinks(p) {
  return [
    p.highlights && link(p.site, `Open ${p.name}`),
    !p.closed && link(`${repository(p)}#readme`, "Full documentation on GitHub"),
    p.version &&
      link(
        `${repository(p)}/releases/tag/v${p.version}`,
        `Release notes for v${p.version}`,
      ),
    !p.highlights && p.site && link(p.site, "Try it online"),
  ]
    .filter(Boolean)
    .join("");
}
function addExample(code) {
  const pre = document.createElement("pre"),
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
}
function renderProject(p) {
  const back = site.guides
    ? `<a href="#guides">← All guides</a>`
    : `<a href="#projects">← All projects</a>`;
  const body = p.highlights
    ? `<ul>${p.highlights.map((text) => `<li>${text}</li>`).join("")}</ul>`
    : `<div id="examples"></div>`;
  page.innerHTML = `<main><article>${back}<small>${p.name}</small><h2>${p.guide}</h2><p>${p.intro}</p>${body}<p>${p.outcome}</p>${projectLinks(p)}</article></main>`;
  p.code?.split("\n\n").forEach(addExample);
}
function card(p, guides) {
  const details = [
    p.type,
    p.version && `v${p.version}`,
    p.owner && `by ${p.owner}`,
  ]
    .filter(Boolean)
    .join(" · ");
  return `<a class="card" style="--ink:${p.color}" href="#${p.slug}"><div class="row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${p.icon}"/></svg>→</div><h3>${guides ? p.guide : p.name}</h3><p>${p.description}</p><span>● ${guides ? p.name : details}</span></a>`;
}
function addFilter(label, matches, guides) {
  const b = document.createElement("button");
  b.textContent = label;
  tabs.append(b);
  b.onclick = () => {
    for (const el of tabs.children) {
      el.classList.toggle("selected", el === b);
      el.setAttribute("aria-pressed", el === b);
    }
    show(matches, guides);
  };
}
function show(matches, guides) {
  grid.innerHTML = projects
    .filter(matches)
    .map((p) => card(p, guides))
    .join("");
}
function renderList(guides) {
  const { title, intro } = guides ? site.guides : site;
  page.innerHTML = `<section><canvas id="scene" width="180" height="100"></canvas><main><small>8BEETS / ${site.label}</small><h1>${title}<em>.</em></h1><p>${intro}</p></main></section><main><aside><h2>${guides ? "Guides" : "Projects"}</h2><div id="tabs"></div></aside><div id="grid"></div></main>`;
  draw(scene);
  if (!site.filters) return show(() => true, guides);
  Object.entries(site.filters).forEach(([label, matches]) =>
    addFilter(label, matches, guides),
  );
  tabs.firstChild.click();
}
function pageTitle(p, guides) {
  if (p) return p.guide;
  return guides ? "Guides" : site.title;
}
function render() {
  const route = location.hash.slice(1),
    p = projects.find((a) => a.slug === route),
    guides = Boolean(site.guides) && route === "guides",
    active = site.guides && (guides || p) ? "#guides" : "#projects";
  document.title = `${pageTitle(p, guides)} · 8beets`;
  document
    .querySelectorAll("nav a")
    .forEach((a) => a.classList.toggle("active", a.hash === active));
  if (p) renderProject(p);
  else renderList(guides);
  scrollTo(0, 0);
}
onhashchange = render;
render();
