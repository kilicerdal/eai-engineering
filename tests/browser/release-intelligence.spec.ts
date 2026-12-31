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
  await expect(hero.locator("img")).toHaveAttribute("src", /optics\.webp/);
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
test("homepage release choices reveal distinct rationales by keyboard", async ({ page }) => {
  await page.goto("/");
  const feature = page.locator(".ri-feature");
  await feature.evaluate(el => el.scrollIntoView({behavior: "instant"}));
  const rationales = new Set<string>();
  for (const choice of ["Ship it", "Hold for review"]) {
    const decision = feature.locator("details").filter({ has: page.getByText(choice, { exact: true }) });
    const toggle = decision.locator("summary");
    await expect(decision).toHaveJSProperty("open", false);
    await toggle.press("Enter");
    await expect(decision).toHaveJSProperty("open", true);
    for (const control of await feature.locator("summary").all()) {
      await expect(control).toBeInViewport({ratio: 0.99});
    }
    const fits = await decision.locator("p").evaluate(p => {
      const box = p.getBoundingClientRect();
      return box.left >= 0 && box.right <= innerWidth && p.scrollWidth <= p.clientWidth + 1;
    });
    expect(fits).toBe(true);
    const explanation = (await decision.innerText()).replace(await toggle.innerText(), "").trim();
    expect(explanation).toMatch(/\w+\s+\w+/);
    rationales.add(explanation);
    await toggle.press("Space");
    await expect(decision).toHaveJSProperty("open", false);
  }
  expect(rationales.size).toBe(2);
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

test("artwork dialogs, project-focused About and release chapters are keyboard accessible", async ({page}) => {
  for (const route of ["/", path]) {
    await page.goto(route);
    const open = page.getByRole("button", {
      name: route === "/" ? "View artwork · The Foundry" : /View artwork ·/,
    });
    await open.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect.poll(() => dialog.locator("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    if (route === "/") await expect(dialog.locator("img")).toHaveAttribute("src", /foundry\.webp/);
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();
    if (route === "/") {
      const menu = page.locator(".atlas-menu");
      if (await menu.isVisible()) await menu.click();
      await page.locator('#atlas-nav a[href="#about"]').click();
      await expect(page.locator("#about")).toBeInViewport();
      await expect(page.locator("#evidence-method")).toContainText("What counts as evidence?");
      await expect(page.locator("body")).not.toContainText(/Meet the engineer|employment history/i);
      for (const file of ["erdal.jpg", "erdal-kilic.html"]) {
        expect((await page.request.get("/collection/" + file)).status()).toBe(404);
      }
    }
  }
  const bar = page.locator(".chapter-bar");
  await bar.locator("summary").click();
  await bar.locator('a[href="#architecture"]').click();
  await expect(page.locator("#architecture")).toBeInViewport();
  await expect(bar.locator("progress")).toHaveAttribute("value", "3");
  await bar.getByRole("link", {name:/Next/}).click();
  await expect(page.locator("#policy")).toBeInViewport();
});

test("studio glossary recovers after no results and evidence views switch", async ({page}) => {
  await page.goto("/engineering");
  await page.getByText("Search the engineering glossary",{exact:true}).click();
  await page.getByLabel("Find a term").fill("zzzzzz");
  await expect(page.getByText("No matching terms.",{exact:false}).first()).toBeVisible();
  await page.locator(".studio-concepts button").click();
  await expect(page.locator(".studio-concept-grid article").first()).toBeVisible();
  for (const name of ["Architecture","Decisions","Failure","Evidence"]) {
    const tab=page.locator(".ek-tabs").getByRole("button",{name,exact:true});
    await tab.click();
    await expect(tab).toHaveAttribute("aria-pressed","true");
  }
});

test("engineering illustrations open independently of the project evidence", async ({page}) => {
  for (const route of ["", "/order-once", "/claim-twice", "/settlementlab", "/agent-reliability-lab"]) {
    await page.goto("/engineering" + route);
    const cover = page.locator(".project-cover");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator(".room-wayfinding")).toHaveCount(0);
    const trigger = cover.getByRole("button", {name: /View artwork/});
    await trigger.focus();
    await page.keyboard.press("Enter");
    const study = cover.locator("#cover-study");
    await expect(study).toBeVisible();
    await expect.poll(() => study.locator("img").evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
    await page.keyboard.press("Escape");
    await expect(study).toBeHidden();
    await expect(trigger).toBeFocused();
    const action = cover.locator('a[href^="#"]');
    const anchor = await action.getAttribute("href");
    await action.click();
    await expect(page.locator(anchor!)).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("chapter navigation handles deep links, reverse travel and the last chapter", async ({page}) => {
  await page.goto(path + "#penny");
  const bar = page.locator(".chapter-bar");
  await expect(bar.locator("progress")).toHaveAttribute("value", "2");
  await bar.getByRole("link", { name: /Previous chapter/ }).click();
  await expect(page.locator("#decision")).toBeInViewport();
  await expect(bar.locator("progress")).toHaveAttribute("value", "1");
  await bar.locator("summary").click();
  await bar.locator('a[href="#explore"]').click();
  await expect(bar.locator("progress")).toHaveAttribute("value", "10");
  await bar.getByRole("link", { name: "Back to top" }).click();
  await expect(page.locator("#release-heading")).toBeInViewport();
});

test("engineering gallery keeps zoom and evidence links tied to each work", async ({page}) => {
  await page.goto("/artworks#engineering");
  const works = page.locator('article[id^="study-"]');
  await expect(works).toHaveCount(6);
  for (const work of await works.all()) {
    const trigger = work.getByRole("button", {name:/View artwork/});
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect.poll(() => dialog.locator("img").evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
    await dialog.getByRole("button", {name:"Look closer"}).click();
    await expect(dialog.getByRole("button", {name:"Fit whole artwork"})).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    const href = await work.locator('a[href*="#"]').getAttribute("href");
    expect(href).toMatch(/^\/engineering.*#/);
  }
  await page.getByRole("link", {name:"Try the rounding test"}).click();
  await expect(page.locator("#penny")).toBeInViewport();
});

test("each homepage capture leads to its own recorded evidence", async ({page}) => {
  for (const [index, slug] of ["order-once", "claim-twice", "settlementlab", "agent-reliability-lab"].entries()) {
    await page.goto("/#engineering");
    await page.locator(".quiet-screenshot-trigger").nth(index).click();
    const link = page.getByRole("dialog").getByRole("link", {name:/Inspect the recorded evidence/});
    await expect(link).toHaveAttribute("href", "/engineering/" + slug + "#evidence");
    await link.click();
    await expect(page.locator("#evidence")).toBeInViewport();
  }
});

test("About gives visitors an evidence path without a personal timeline", async ({page}) => {
  await page.goto("/#evidence-method");
  const method = page.locator("#evidence-method");
  await expect(method.locator("ol a")).toHaveCount(3);
  for (const [i, step] of ["penny", "cases", "evidence"].entries()) {
    await expect(method.locator("ol a").nth(i)).toHaveAttribute("href", path + "#" + step);
  }
  await expect(method.getByRole("link", { name: /Source on GitHub/ })).toHaveAttribute("href", "https://github.com/kilicerdal/release-intelligence");
  await expect(method).not.toContainText(/résumé|employment history|linkedin|meet the engineer/i);
});
