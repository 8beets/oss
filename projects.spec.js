import { test, expect } from "@playwright/test";

const sites = {
  urbanlabs: "https://urbanlabs.fyi",
  feednation: "https://feednation.fyi",
  simroma: "https://simroma.com",
  storylined: "https://storylined.fyi",
};
// Projects whose repositories anyone can open.
const sources = {
  urbanlabs: "https://github.com/8beets/urbanlabs#readme",
  simroma: "https://github.com/theletterf/annamo#readme",
};

test("open every project", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page).toHaveTitle("Projects · 8beets");
  await expect(
    page.getByRole("link", { name: "Open source" }),
  ).toHaveAttribute("href", "https://oss.8beets.com");
  await expect(
    page.getByRole("link", { name: "More at 8beets.com" }),
  ).toHaveAttribute("href", "https://8beets.com");
  const cards = page.locator(".card");
  await expect(cards).toHaveCount(4);
  for (const [slug, url] of Object.entries(sites)) {
    await page.locator(`.card[href="#${slug}"]`).click();
    const article = page.locator("article");
    await expect(article).not.toContainText("undefined");
    await expect(article.getByRole("link", { name: /^Open / })).toHaveAttribute(
      "href",
      url,
    );
    const source = article.getByRole("link", { name: /on GitHub/ });
    if (sources[slug])
      await expect(source).toHaveAttribute("href", sources[slug]);
    else await expect(source).toHaveCount(0);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.getByText("← All projects").click();
    await expect(cards).toHaveCount(4);
  }
  await page.goto("/#simroma");
  for (const [name, url] of [
    ["SimBarna", "https://simbarna.com"],
    ["theletterf", "https://github.com/theletterf"],
  ])
    await expect(
      page.getByRole("link", { name, exact: true }),
    ).toHaveAttribute("href", url);
  // This site has no guides, so an old or mistyped address shows the list.
  await page.goto("/#guides");
  await expect(cards).toHaveCount(4);
  expect(errors).toEqual([]);
});
