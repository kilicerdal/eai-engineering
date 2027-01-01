import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFile } from "node:fs/promises";

const path = "/engineering/release-intelligence";

async function chapterIndex(page: Page) {
  const bar = page.locator(".chapter-bar");
  const desktop = bar.locator(":scope > .ri-index");
  if (await desktop.isVisible()) return desktop;
  await bar.locator("summary").click();
  return bar.locator("details .ri-index");
}

test("flagship leads to five decisions and an individual review report", async ({
  page, browserName,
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
  const prices = panel.locator("tbody th");
  const question = panel.locator("h3[tabindex]");
  await expect(prices).toHaveText(["$1.04", "$1.06"]);
  for (const [i, label] of [
    "Request another test",
    "Require an assertion",
    "The written rebate rule",
    "Check every cent through $100",
    "Review the tested revision and evidence",
  ].entries()) {
    await panel.getByRole("button", { name: label }).click();
    await expect(panel.getByRole("status")).not.toBeEmpty();
    if (i === 0) {
      await expect(prices).toHaveText(["$1.04", "$1.05", "$1.06"]);
      await expect(panel.locator("tbody tr").nth(1).locator("td")).toHaveText(["11¢", "10¢", "Missed"]);
    }
    if (i < 4) {
      await panel.getByRole("button", { name: /Next decision/ }).click();
      await expect(question).toBeFocused();
      await expect(question).toBeInViewport({ratio: 1});
      await page.keyboard.press(browserName==="webkit"?"Alt+Tab":"Tab");
      await expect(panel.getByRole("button").first()).toBeFocused();
    }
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
  await expect(question).toBeFocused();
  await expect(panel.getByRole("table")).toBeVisible();
  await expect(prices).toHaveText(["$1.04", "$1.06"]);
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
    await expect(feature.locator(".ri-study strong")).toHaveText(["10,001","500","0"]);
    await expect(decision.locator("strong")).toHaveText("10¢ paid / 11¢ owed");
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

test("the interview heading clears the chapter bar from both entry points", async ({page}) => {
  const heading = page.locator("#interview");
  for (const direct of [true, false]) {
    await page.goto(direct ? path + "#interview" : path);
    if (!direct) {
      await page.locator(".chapter-bar summary").click();
      await expect(page.getByText("Choose a reading path")).toBeVisible();
      await page.getByRole("link", {name:/Hiring teams/}).click();
    }
    await expect(page.locator(".chapter-bar progress")).toHaveAttribute("value", "10");
    await expect(heading).toBeInViewport({ratio: 1});
    await expect.poll(() => page.evaluate(() => {
      const bar = document.querySelector(".chapter-bar")!.getBoundingClientRect();
      return Math.round(document.getElementById("interview")!.getBoundingClientRect().top - bar.bottom);
    })).toBeGreaterThanOrEqual(16);
  }
});

test("the same rebate figures share a baseline on both pages", async ({page}) => {
  for (const route of ["/", path]) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const stats = page.getByRole("navigation", { name: "Synthetic rebate results" });
    await expect(stats.locator("strong")).toHaveText(["2", "$1.05", "10%"]);
    await stats.getByRole("button", {name:"See results now"}).click();
    await expect(stats.locator("strong")).toHaveText(["10,001", "500", "0"]);
    await expect(stats.getByRole("link")).toHaveText([/Prices tested$/, /Mismatches$/, /Left after fix$/]);
    const prefix = route === "/" ? path : "";
    await expect(stats.getByRole("link",{name:/Mismatches/})).toHaveAttribute("href",prefix+"#sweep");
    await expect(stats.getByRole("link",{name:/Left after fix/})).toHaveAttribute("href",prefix+"#evidence");
    if (route === path) {
      await expect(page.locator("#sweep")).toContainText("500 mismatches");
      await expect(page.locator("#evidence")).toContainText("zero after repair");
    }
    const tops = await stats.locator("strong").evaluateAll(nodes => nodes.map(n => n.getBoundingClientRect().top));
    expect(Math.max(...tops) - Math.min(...tops)).toBeLessThan(1);
  }
});

test("mismatch rates use the full price range and reset restores the failing sample", async ({ page }) => {
  await page.goto(path + "#penny");
  const panel = page.locator("#penny");
  const chart = panel.locator(".ri-map");
  await expect(chart.locator("strong")).toHaveText(["500 / 10,001 · ≈ 5.0%", "0 / 10,001 · 0%"]);
  const [candidate, repair] = await chart.locator("i").evaluateAll(bars =>
    bars.map(bar => bar.getBoundingClientRect().width / bar.parentElement!.getBoundingClientRect().width),
  );
  expect(candidate).toBeCloseTo(500 / 10_001, 3);
  expect(repair).toBe(0);

  const choose = (name: string) => panel.getByRole("button", { name, exact: true }).click();
  const tie=panel.locator(".ri-test-outcomes [data-outcome]");
  await expect(tie).toHaveText("Tie failed");
  await choose("Remove assertion");
  await expect(tie).toHaveText("No assertion");
  await expect(panel.locator(".ri-test-code")).not.toContainText("assertEquals");
  await choose("$1.15");
  await choose("Repair");
  await expect(panel.locator("#sweep")).toHaveText("0 mismatches in 10,001 prices · Repair");
  await expect(tie).toHaveText("No assertion");
  await choose("Restore assertion");
  await expect(tie).toHaveText("Tie passed");
  await choose("Reset simulation");
  await expect(panel.getByRole("slider")).toHaveValue("105");
  await expect(panel.locator("#sweep")).toHaveText("500 mismatches in 10,001 prices · Candidate");
  await expect(panel.getByText(/2 of 3 passed/)).toBeVisible();
});

test("rebate, assertion, repair and accessible navigation", async ({
  page,
}) => {
  await page.goto(path);
  const panel = page.locator("#penny");
  await expect(panel.getByText(/500 mismatches in/)).toBeVisible();
  await expect(panel.getByText(/Underpaid by/)).toBeVisible();
  await expect(panel.locator("mark")).toHaveText("RoundingMode.HALF_EVEN");
  await panel.getByRole("button", { name: "Remove assertion" }).click();
  await expect(panel.getByText(/never checked/)).toBeVisible();
  await panel.getByRole("button", { name: "Restore assertion" }).click();
  await expect(panel.getByText(/2 of 3 passed/)).toBeVisible();
  await panel.getByRole("button", { name: "$1.15" }).click();
  await expect(panel.getByText("Match", { exact: true })).toBeVisible();
  for (const rev of ["Original", "Repair"]) {
    await panel.getByRole("button", { name: rev }).click();
    await expect(panel.getByText(/^0 mismatches in/)).toBeVisible();
    await expect(panel.locator("mark")).toHaveText(rev === "Original" ? "(paid + 5L) / 10" : "RoundingMode.HALF_UP");
  }
  await expect(page.locator(".ri-chapter")).toHaveCount(10);
  await expect(page.locator("#architecture summary small")).toHaveCount(6);
  await expect(page.locator("#ai figure i")).toHaveCount(20);
  await expect(page.locator("#evidence .ri-total b")).toHaveText("2,886");
  await expect(page.locator("#evidence .ri-counts").first().locator("b")).toHaveText(["2,168", "14", "8", "232", "232", "232"]);
  await expect(page.locator("#evidence .ri-counts").last().locator("b")).toHaveText(["61", "508", "294"]);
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
  const index = await chapterIndex(page);
  await index.locator('a[href="#architecture"]').press("Enter");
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
    const actions = cover.locator('a[href^="#"]');
    await expect(actions).toHaveCount(route ? 1 : 2);
    for (const action of await actions.all()) {
      const anchor = await action.getAttribute("href");
      await action.click();
      await expect(page.locator(anchor!)).toBeInViewport();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("wide screens keep the chapter index in view and phones combine it with reading paths", async ({ page }) => {
  await page.setViewportSize({width: 1440, height: 900});
  await page.goto(path + "#penny");
  const bar = page.locator(".chapter-bar");
  const index = bar.locator(":scope > .ri-index");
  await expect(index.getByRole("link")).toHaveCount(10);
  await expect(index.locator("[aria-current]")).toHaveAttribute("href", "#penny");
  await index.locator('a[href="#review"]').click();
  await expect(index.locator("[aria-current]")).toHaveAttribute("href", "#review");
  await expect(index).toBeInViewport({ratio: 1});

  await page.setViewportSize({width: 390, height: 844});
  await expect(index).toBeHidden();
  const trigger = bar.locator("summary");
  await trigger.press("Enter");
  const menu = bar.locator("details");
  await expect(menu.locator(".ri-index").getByRole("link")).toHaveCount(10);
  await expect(menu.getByRole("link", {name:/minutes?/})).toHaveCount(4);
  await menu.getByRole("link", {name:/Hiring teams/}).press("Escape");
  await expect(menu).toHaveJSProperty("open", false);
  await expect(trigger).toBeFocused();
  await trigger.press("Space");
  await menu.locator('.ri-index a[href="#ai"]').press("Enter");
  await expect(menu).toHaveJSProperty("open", false);
  await expect(bar.locator("progress")).toHaveAttribute("value", "6");
  await expect(page.locator("#ai")).toBeInViewport();
});

test("chapter shortcuts reach the requested evidence below the sticky bar", async ({page}) => {
  await page.setViewportSize({width:844,height:390});
  const bar = page.locator(".chapter-bar");
  await page.goto(path + "#evidence");
  await expect(bar.locator("progress")).toHaveAttribute("value","8");
  await bar.locator("summary").click();
  await bar.getByRole("link", {name:/Verification scope/}).press("Enter");
  await expect(bar.locator("details")).toHaveJSProperty("open", false);
  const target = page.locator("#verification-scope");
  await expect(target).toBeFocused();
  await expect(target).toBeInViewport({ratio:1});
  await expect.poll(() => target.evaluate(el => {
    const bottom = document.querySelector(".chapter-bar")!.getBoundingClientRect().bottom;
    return el.getBoundingClientRect().top - bottom;
  })).toBeGreaterThanOrEqual(16);
});

test("chapter navigation handles deep links, reverse travel and the last chapter", async ({page}) => {
  await page.goto(path + "#penny");
  const bar = page.locator(".chapter-bar");
  await expect(bar.locator("progress")).toHaveAttribute("value", "2");
  await bar.getByRole("link", { name: /Previous chapter/ }).click();
  await expect(page.locator("#decision")).toBeInViewport();
  await expect(bar.locator("progress")).toHaveAttribute("value", "1");
  const index = await chapterIndex(page);
  await index.locator('a[href="#explore"]').click();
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
  for (const [i, step] of ["penny", "sweep", "evidence"].entries()) {
    await expect(method.locator("ol a").nth(i)).toHaveAttribute("href", path + "#" + step);
  }
  await expect(method.getByRole("link", { name: /Source on GitHub/ })).toHaveAttribute("href", "https://github.com/kilicerdal/release-intelligence");
  await expect(method).not.toContainText(/résumé|employment history|linkedin|meet the engineer/i);
  await method.getByRole("link", { name: /missed 500 prices/ }).click();
  await expect(page.locator("#sweep")).toContainText("500 mismatches in 10,001 prices");
  await expect(page.locator("#sweep")).toBeInViewport();
});

test("the scale follows the evidence and the report preserves decisions independently of advice",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto(path);
  const beam=page.locator(".ri-scale .ri-beam");
  await expect(beam.locator('ellipse')).toHaveCount(2);
  await expect(page.locator('.ri-label>span b')).toHaveText(Array.from({length:10},(_,i)=>String(i+1).padStart(2,'0')));
  const angle=()=>beam.evaluate(el=>getComputedStyle(el).transform);
  const level=await angle();
  await page.getByRole("button",{name:"See results now"}).click();
  await expect.poll(angle).not.toEqual(level);
  // The global reduced-motion override sets a nominal 0.01ms duration.
  expect(await beam.evaluate(el=>parseFloat(getComputedStyle(el).transitionDuration))).toBeLessThan(.001);
  await page.getByRole("button",{name:"Review the inputs"}).click();
  await expect.poll(angle).toEqual(level);
  const panel=page.locator("#decision");
  for(const [i,choice] of ["Approve release","Accept the log","The current output","Repeat $1.05","Automatically deploy"].entries()){
    await panel.getByRole('button',{name:choice}).click();
    if(i===0) await expect.poll(angle).not.toEqual(level);
    if(i<4)await panel.getByRole("button",{name:/Next decision/}).click();
  }
  await expect.poll(angle).toEqual(level);
  await expect(page.locator(".ri-chapter .ri-plate")).toHaveCount(10);
  const report=panel.locator(".decision-paper");
  await expect(report.locator("dd")).toHaveText(["Approve release","Automatically deploy"]);
  await expect(report.getByRole("heading",{name:"Hold the candidate."})).toBeVisible();
  await expect(report).toContainText("Prices above $100");
  await expect(page.locator(".ri-conclusion .ri-restored")).toBeVisible();
  await page.emulateMedia({media:'print'});
  await expect(report.locator("dd").last()).toBeVisible();
  await expect(page.locator(".ri-conclusion")).toBeHidden();
});

test("the architecture drawing and the source disclosures follow the same six stages",async({page})=>{
  await page.goto(path+"#architecture");
  const map=page.getByRole('group',{name:'Trace one rebate change'});
  const steps=map.getByRole("button");
  await expect(steps).toHaveCount(6);
  for(let i=0;i<6;i++){
    await steps.nth(i).press('Enter');
    await expect(steps.nth(i)).toHaveAttribute("aria-pressed","true");
    const detail=page.locator("#ri-stage-"+i);
    await expect(detail).toHaveJSProperty("open",true);
    await expect(page.locator("#architecture details[open]")).toHaveCount(1);
    await expect(page.locator("#architecture [role=status] a")).toHaveAttribute("href",(await detail.locator("a").getAttribute("href"))!);
  }
  await page.locator("#architecture summary").first().press('Enter');
  await expect(steps.first()).toHaveAttribute("aria-pressed","true");
});
