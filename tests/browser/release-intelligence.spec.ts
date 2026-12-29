import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFile } from "node:fs/promises";

const path = "/engineering/release-intelligence";

test("flagship leads to five decisions and an individual review report", async ({
  page,
}) => {
  await page.goto("/");
  const hero = page.locator(".ri-feature");
  await hero.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      hero.locator("img").evaluate((img: HTMLImageElement) => img.naturalWidth),
    )
    .toBeGreaterThan(0);
  await hero.getByRole("link", { name: /Take the release challenge/ }).click();
  await expect(page).toHaveURL(/release-intelligence#decision$/);
  const panel = page.locator("#decision");
  for (const [i, label] of [
    "Request another test",
    "Require an assertion",
    "The written rebate rule",
    "Check every cent through $100",
    "Review the tested revision and evidence",
  ].entries()) {
    await panel.getByRole("button", { name: label }).click();
    await expect(panel.getByRole("status")).not.toBeEmpty();
    if (i < 4)
      await panel.getByRole("button", { name: /Next decision/ }).click();
  }
  const [file] = await Promise.all([
    page.waitForEvent("download"),
    panel.getByRole("link", { name: /Download my decision/ }).click(),
  ]);
  expect(file.suggestedFilename()).toBe("release-review.txt");
  const report = await readFile(await file.path(), "utf8");
  expect(report.match(/Your decision/g)).toHaveLength(5);
  expect(report).toContain("Request another test");
  await panel.getByRole("button", { name: "Start over" }).click();
  await expect(panel.getByRole("table")).toBeVisible();
  await expect(
    panel.getByRole("link", { name: /Download my decision/ }),
  ).toHaveCount(0);
});
test("rebate, assertion, repair and accessible navigation", async ({
  page,
}) => {
  await page.goto(path);
  const panel = page.locator("#penny");
  await expect(panel.getByText(/500 mismatches in/)).toBeVisible();
  await expect(panel.getByText(/Underpaid by/)).toBeVisible();
  await panel.getByRole("button", { name: "Remove assertion" }).click();
  await expect(panel.getByText(/never checked/)).toBeVisible();
  await panel.getByRole("button", { name: "Restore assertion" }).click();
  await expect(panel.getByText(/2 of 3 passed/)).toBeVisible();
  await panel.getByRole("button", { name: "$1.15" }).click();
  await expect(panel.getByText("Match", { exact: true })).toBeVisible();
  for (const rev of ["Original", "Repair"]) {
    await panel.getByRole("button", { name: rev }).click();
    await expect(panel.getByText(/^0 mismatches in/)).toBeVisible();
  }
  await expect(page.locator(".ri-chapter")).toHaveCount(10);
  await page.locator("#architecture summary").first().click();
  await page.locator("#cases summary").last().click();
  await page.locator("#evidence summary").first().click();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(
    (
      await new AxeBuilder({ page })
        .include(".ri-page")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
});
test("directory filtering and project comparison include the flagship", async ({
  page,
}) => {
  await page.goto("/engineering/projects");
  const title = page.getByRole("heading", { name: "Release Intelligence" });
  await expect(title).toBeVisible();
  const search = page.getByRole("searchbox", { name: "Search projects" });
  await search.fill("rebate JUnit");
  await expect(page.locator(".main-directory article")).toHaveCount(1);
  await expect(title).toBeVisible();
  await search.clear();
  await page.getByRole("button", { name: "Healthcare", exact: true }).click();
  await expect(title).toHaveCount(0);
  await page
    .getByRole("button", { name: "Quality Engineering", exact: true })
    .click();
  await expect(title).toBeVisible();
  await page.goto("/engineering#trust-workbench");
  await page.locator(".trust-comparison>summary").click();
  await page
    .locator(".trust-comparison select")
    .first()
    .selectOption("release-intelligence");
  await expect(page.locator(".trust-compare-grid")).toContainText(
    "Published v16.0.0",
  );
});
