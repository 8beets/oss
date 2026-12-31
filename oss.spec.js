import { test, expect } from "@playwright/test";

test("filter projects and open every guide", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: "More at 8beets.com" }),
  ).toHaveAttribute("href", "https://8beets.com");
  const cards = page.locator(".card");
  for (const [name, count] of [
    ["All", 8],
    ["Libraries", 4],
    ["GitHub Actions", 2],
    ["Apps", 1],
    ["Contributions", 1],
  ]) {
    await page.getByRole("button", { name }).click();
    await expect(cards).toHaveCount(count);
  }
  await page.getByRole("link", { name: "Guides", exact: true }).click();
  await expect(cards).toHaveCount(8);
  for (const card of await cards.all()) {
    const slug = (await card.getAttribute("href")).slice(1);
    await card.click();
    const owner = slug === "annamo" ? "theletterf" : "8beets";
    await expect(
      page.getByRole("link", { name: "Full documentation on GitHub" }),
    ).toHaveAttribute("href", `https://github.com/${owner}/${slug}#readme`);
    await expect(page.locator("article")).not.toContainText("undefined");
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
    await expect(cards).toHaveCount(8);
  }
  expect(errors).toEqual([]);
});
