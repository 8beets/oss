import { test, expect } from "@playwright/test";

test("filter projects and open every guide", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const cards = page.locator(".card");
  for (const [name, count] of [
    ["All", 6],
    ["Libraries", 4],
    ["GitHub Actions", 2],
  ]) {
    await page.getByRole("button", { name }).click();
    await expect(cards).toHaveCount(count);
  }
  await page.getByRole("link", { name: "Guides", exact: true }).click();
  await expect(cards).toHaveCount(6);
  for (const card of await cards.all()) {
    const slug = (await card.getAttribute("href")).slice(1);
    await card.click();
    await expect(page.locator("article a").last()).toHaveAttribute(
      "href",
      "https://github.com/8beets/" + slug + "#readme",
    );
    for (const button of await page.locator("article button").all()) {
      await button.click();
      await expect(button).toHaveText("Copied");
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.getByText("← All guides").click();
    await expect(cards).toHaveCount(6);
  }
  expect(errors).toEqual([]);
});
