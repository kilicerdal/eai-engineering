import { expect, test } from "@playwright/test";

test("Engineering Studio navigation and a planning flow work across browsers", async ({ page }) => {
  await page.goto("/engineering");
  await expect(page.getByRole("main")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Find a useful route through the Studio." })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Engineering Studio navigation" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.goto("/engineering/lab?view=requirements#lab-workspace");
  const planner = page.locator(".lab-tool");
  await expect(planner.locator("#requirements-title")).toBeVisible();
  await planner.locator("#requirements-preset").selectOption("0");
  await planner.getByRole("button", { name: "Build review checklist →" }).click();
  await expect(planner.locator("#requirements-title")).toBeVisible();
  await expect(planner.getByRole("heading", { name: "Observed / supplied" })).toBeVisible();
  await expect(planner.getByText(/This checklist identifies review questions/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.goto("/engineering/order-once");
  await expect(page.locator("main.failure-story h1")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Case study navigation" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Engineering Studio/ })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.goto("/engineering/projects");
  await expect(page.locator("#directory-title")).toBeVisible();
  await expect(page.getByRole("group", { name: "Project category" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.goto("/engineering");
  await expect(page.locator("#studio-guide-title")).toBeAttached();
  await expect(page.getByLabel("Search the Engineering Studio")).toBeAttached();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
