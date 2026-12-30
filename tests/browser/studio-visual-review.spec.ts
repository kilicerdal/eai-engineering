import { expect, test } from "@playwright/test";

test("header and footer Projects links reveal the same keyboard destination", async ({ page }) => {
  for (const header of [true, false]) {
    await page.goto("/");
    const menu = page.locator(".atlas-menu");
    if (header && await menu.isVisible()) await menu.click();
    const link = page.locator(header ? '#atlas-nav a[href="#project-work"]' : '.home-jump-nav a[href="#project-work"]').first();
    await link.click();
    await expect(page.locator("#project-work")).toBeFocused();
    await expect(page.locator("#project-work")).toBeInViewport();
  }
});

test("engineering search, prediction and stored outcomes", async ({ page }) => {
  await page.goto("/engineering");
  await page.getByRole("button", { name: "Neither", exact: true }).click();
  await expect(page.locator(".retry-reveal")).toContainText("Both kept one record");
  await page.locator("#studio-search").fill("test");
  const reveal = page.getByRole("button", { name: /Show all \d+ results/ });
  const count = Number((await reveal.innerText()).match(/\d+/)?.[0]);
  await expect(page.locator("#studio-matches li")).toHaveCount(8);
  await reveal.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#studio-matches li")).toHaveCount(count);
  await expect(page.locator("#studio-search")).toHaveValue("test");
});

test("an artwork without numbered stops has a usable prompt and opens fullscreen", async ({ page }) => {
  await page.goto("/study/art/painting/monet-04");
  await page.getByText("Where should I look?", { exact: true }).click();
  await expect(page.getByText(/Follow the roof beams/).first()).toBeVisible();
  await page.locator(".art-view-trigger img").first().click();
  await expect(page.locator(".art-viewer")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".art-viewer")).toBeHidden();
});

test("Nobel filters and illustrated results survive a story visit", async ({ page }) => {
  await page.goto("/study/nobel");
  const field = page.locator(".nobel-filter-row select").first();
  await field.selectOption("Physics");
  await page.getByText("Illustrated stories", { exact: true }).click();
  await expect(page).toHaveURL(/view=illustrated.*field=Physics/);
  await page.locator('.nobel-search-results a[href*="/study/nobel/"]').first().click();
  await expect(page).toHaveURL(/nobel\//);
  await page.goBack();
  await expect(field).toHaveValue("Physics");
  await expect(page.locator(".nobel-search-results")).toBeVisible();
});

test("the shortcut stays clear of Back and Austen opens on the original text", async ({ page }) => {
  await page.goto("/study/reading");
  const skip = page.locator(".studio-skip-link");
  await expect(skip).not.toBeInViewport();
  await skip.focus();
  await expect(skip).toBeInViewport();
  await page.goto("/study/reading/1342?focus=1");
  await expect(page.locator(".rr-inline-orientation")).toContainText("Chapter I.");
  await expect(page.locator(".rr-inline-orientation")).not.toContainText("I.]");
  await expect(page.getByText(/^It is a truth universally acknowledged/).first()).toBeVisible();
});

test("a discovery can be revealed, saved and followed by another", async ({ page }) => {
  await page.goto("/study/curiosity");
  const reveal = page.locator(".curiosity-reveal").first();
  await reveal.click();
  const save = page.locator(".curiosity-save").first();
  await save.click();
  await expect(save).toHaveAttribute("aria-pressed", "true");
  await page.locator(".curiosity-next").first().click();
  await expect(reveal).toBeVisible();
});
