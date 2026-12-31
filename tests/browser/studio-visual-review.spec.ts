import { expect, test } from "@playwright/test";

test("header and footer Projects links open the same project directory", async ({ page }) => {
  for (const header of [true, false]) {
    await page.goto("/");
    const menu = page.locator(".atlas-menu");
    if (header && await menu.isVisible()) await menu.click();
    const link = page.locator(header ? '#atlas-nav a[href="/engineering/projects"]' : '.home-jump-nav a[href="/engineering/projects"]').first();
    await link.click();
    await expect(page).toHaveURL(/\/engineering\/projects$/);
    await expect(page.locator("#directory-title")).toBeVisible();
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
  await expect(page.getByRole("heading", {level: 1, name: /Pride and Prejudice/i})).toHaveCount(1);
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

test("catalogue keeps one cover per title and aligns the reading links in each row", async ({ page }, testInfo) => {
  await page.goto("/study/reading");
  const grid = page.locator(".rr-book-tiles-grid");
  await expect(grid).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const books = await grid.locator("article").evaluateAll(nodes => nodes.map(node => ({
    title: node.getAttribute("aria-label"),
    covers: node.querySelectorAll(".rr-binding").length,
    top: Math.round(node.getBoundingClientRect().top),
    action: Math.round(node.querySelector(".rr-tile-read")!.getBoundingClientRect().top)
  })));
  expect(books.length).toBeGreaterThan(1);
  expect(new Set(books.map(book => book.title)).size).toBe(books.length);
  const rows = new Map<number, number>();
  for (const book of books) {
    expect(book.covers).toBe(1);
    expect(Math.abs((rows.get(book.top) ?? book.action) - book.action), book.title ?? "").toBeLessThanOrEqual(1);
    rows.set(book.top, book.action);
  }
  await testInfo.attach("catalogue", { body: await grid.screenshot({ animations: "disabled" }), contentType: "image/png" });
  await grid.locator(".rr-binding button").first().click();
  await expect(page.getByRole("dialog").first()).toBeVisible();
});

test("an era essay returns to its painting on the Art Room timeline", async ({page}) => {
  await page.goto("/study/art/era/baroque");
  await page.getByRole("navigation", {name:"Adjacent eras"}).getByRole("link", {name:"All eras"}).click();
  const period = page.locator("#era-baroque");
  await expect(period).toBeInViewport();
  await expect(period).toBeFocused();
  await expect(period.getByRole("heading")).toContainText("Baroque");
  await expect(period.locator("img").first()).toBeInViewport();
});

test("a missing page offers recovery without a broken sharing link", async ({page}) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  const response = await page.goto("/study/unavailable-room");
  expect(response?.status()).toBe(404);
  const recovery = page.getByRole("navigation", {name:"Continue exploring"});
  await expect(recovery.getByRole("link")).toHaveCount(3);
  await expect(page.getByRole("button", {name:"Copy public page link"})).toHaveCount(0);
  await recovery.getByRole("link", {name:/Learning Studio/}).click();
  await expect(page).toHaveURL(/\/study$/);
  await expect(page.locator("#learning-rooms")).toBeVisible();
  expect(errors).toEqual([]);
});
