import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFile } from "node:fs/promises";
const route = "/engineering/order-once";
test("prediction, protected replay and injected defect use recorded data without executing APIs", async ({
  page,
}) => {
  const posts: string[] = [];
  page.on("request", (request) => {
    if (request.method() === "POST") posts.push(request.url());
  });
  await page.goto(route);
  await expect(
    page.getByRole("button", { name: "Reveal recorded result" }),
  ).toBeDisabled();
  const answer = page.getByRole("radio", { name: /Return the existing order/ });
  await answer.focus();
  await answer.press("Space");
  await page.getByRole("button", { name: "Reveal recorded result" }).click();
  await expect(
    page.getByRole("heading", { name: "One order. A confirmed retry." }),
  ).toBeFocused();
  await expect(page.locator(".failure-response").nth(1)).toContainText(
    "HTTP 200",
  );
  await expect(page.locator(".failure-response").nth(1)).toContainText(
    "Original order returned",
  );
  await page
    .getByRole("button", { name: "Injected duplicate defect", exact: true })
    .click();
  await expect(page.locator(".failure-response").nth(1)).toContainText(
    "HTTP 201",
  );
  await expect(page.locator(".failure-response").nth(1)).toContainText(
    "Different order created",
  );
  await expect(
    page.getByRole("heading", { name: "When a retry becomes another order." }),
  ).toBeVisible();
  expect(posts).toEqual([]);
});
test("a different prediction receives an explanation and can be reset accessibly", async ({
  page,
}) => {
  await page.goto(route);
  await page.getByRole("radio", { name: /Create another order/ }).check();
  await page.getByRole("button", { name: "Reveal recorded result" }).click();
  await expect(page.locator("#predict").getByRole("status")).toContainText(
    "The healthy control returned the existing order",
  );
  await page.getByRole("button", { name: "Try the prediction again" }).click();
  await expect(
    page.getByRole("radio", { name: /Return the existing order/ }),
  ).toBeFocused();
  await expect(
    page.getByRole("button", { name: "Reveal recorded result" }),
  ).toBeDisabled();
});
test("complete evidence download preserves provenance and pinned source references", async ({
  page,
}) => {
  await page.goto(route);
  await page
    .getByText("Capture identity, full step record and reproduction", {
      exact: true,
    })
    .click();
  const downloadEvent = page.waitForEvent("download");
  await page
    .getByRole("link", { name: /Download the complete safe JSON record/ })
    .click();
  const download = await downloadEvent;
  const path = await download.path();
  expect(path).toBeTruthy();
  const capture = JSON.parse(await readFile(path!, "utf8"));
  expect(capture.origin).toBe("authored-offline-example");
  expect(capture.modelCalls).toBe(0);
  expect(capture.divergence.actual.sameOrder).toBe(false);
  for (const link of await page.locator(".failure-source-grid a").all())
    expect(await link.getAttribute("href")).toContain(
      "/blob/" + capture.source.commit + "/",
    );
  expect(JSON.stringify(capture)).not.toMatch(
    /demo-pass|postgresql:\/\/|atlas_session=|OPENAI_API_KEY/,
  );
});
test("the revealed story and expanded evidence fit the viewport and selected accessibility rules", async ({
  page,
}, info) => {
  await page.goto(route);
  await page.getByRole("radio", { name: /Return the existing order/ }).check();
  await page.getByRole("button", { name: "Reveal recorded result" }).click();
  await page
    .getByRole("button", { name: "Injected duplicate defect", exact: true })
    .click();
  await page
    .getByText("Capture identity, full step record and reproduction", {
      exact: true,
    })
    .click();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.screenshot({
    path: `artifacts/engineering-story/${info.project.name}.png`,
    fullPage: true,
  });
});
test("homepage opens the flagship and keeps project, learning and chat routes distinct", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator(".atlas-hero");
  await expect(hero.getByRole("heading", { level: 1, name: "Would you ship it?", exact: true })).toBeVisible();
  const flagship = hero.locator(".atlas-button.primary");
  await expect(flagship).toHaveAccessibleName(/^Explore Release Intelligence/);
  await expect(flagship).toHaveAttribute("href", "/engineering/release-intelligence");
  await expect(hero.getByRole("link", { name: /^All projects/ })).toHaveAttribute("href", "/engineering/projects");
  await expect(page.locator('.atlas-header .atlas-dai-entry')).toHaveAttribute('href','/study');
  await expect(page.locator('.ek-routes a[href="/chat"]')).toHaveAttribute('href','/chat');
  await flagship.click();
  await expect(page).toHaveURL(/\/engineering\/release-intelligence$/);
  await expect(page.locator(".ri-page #release-heading")).toContainText("Release Intelligence");
});

test('homepage section links support keyboard jumps without legacy route redirects', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const navigation = page.getByRole('navigation', { name: 'Homepage sections' });
  for (const [name, id] of [['Release Intelligence', 'project-work'], ['Selected work', 'engineering'], ['Learning', 'learning'], ['Solve & explore', 'artwork'], ['Contact', 'contact']]) {
    await navigation.getByRole('link', { name, exact: true }).focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(`/#${id}$`));
    const destination = page.locator(id === 'artwork' ? '#problem-entry' : `#${id}`);
    await expect(destination).toBeFocused();
    await expect(destination).toBeInViewport();
    const bounds = await page.locator(`#${id}`).boundingBox();
    expect(bounds).not.toBeNull();
    expect(bounds!.y).toBeGreaterThanOrEqual(50);
    expect(bounds!.y).toBeLessThan(150);
    await expect(navigation.getByRole('link', { name, exact: true })).toHaveAttribute('aria-current', 'location');
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('the original About background loads near its section rather than at first paint', async ({ page }) => {
  const artworkRequests: string[] = [];
  page.on('request', request => {
    if (request.url().includes('orbital-score.webp')) artworkRequests.push(request.url());
  });
  await page.goto('/');
  await expect(page.locator('.home-primary-actions')).toBeVisible();
  expect(artworkRequests).toHaveLength(0);
  await page.goto('/#about');
  await expect.poll(() => artworkRequests.length).toBeGreaterThan(0);
  const original = page.locator('#about .about-artwork-entry .heritage-row-picture img');
  await expect(original).toHaveAttribute('src', /orbital-score\.webp/);
  await expect.poll(() => original.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
});

test("hero starts exactly one high-priority request for The Foundry", async ({ page, context }) => {
  const session = await context.newCDPSession(page);
  await session.send("Network.enable");
  await session.send("Network.setCacheDisabled", { cacheDisabled: true });
  const requests: { url: string; priority: string }[] = [];
  session.on("Network.requestWillBeSent", event => {
    if (event.request.url.includes("foundry.webp")) {
      requests.push({ url: event.request.url, priority: event.request.initialPriority });
    }
  });
  await page.goto("/");
  const hero = page.locator(".atlas-landscape");
  await expect(hero).toHaveAttribute("fetchpriority", "high");
  await expect(hero).toHaveAttribute("loading", "eager");
  await expect.poll(() => hero.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  expect(requests).toHaveLength(1);
  expect(requests[0].priority).toBe("High");
  const imageUrl = new URL(requests[0].url);
  expect(imageUrl.searchParams.get("url")).toBe("/atelier/foundry.webp");
  expect(imageUrl.searchParams.get("q")).toBe("75");
});

test("the foundry light respects changes to reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const light = () => page.locator(".atlas-hero").evaluate(el =>
    getComputedStyle(el, "::after").animationName);
  await expect.poll(light).toBe("cast");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(light).toBe("none");
  await page.locator(".bench-controls button").click();
  await expect(page.locator(".bench-penny")).toHaveCSS("animation-name", "none");
  await expect(page.locator(".rebate-bench .objective")).toHaveCSS("transform", "none");
  await expect(page.locator(".atlas-landscape")).toBeVisible();
});

test("project index preserves open studies, links and screenshot controls", async ({ page }) => {
  await page.goto("/#engineering");
  const works = page.locator("#engineering .main-project");
  const gallery = page.getByRole("radio", { name: "Gallery", exact: true });
  const index = page.getByRole("radio", { name: "Index", exact: true });
  await expect(gallery).toBeChecked();
  await expect(works.locator(".ek-plate:visible")).toHaveCount(4);
  await works.first().locator("summary").click();
  await gallery.press("ArrowRight");
  await expect(index).toBeChecked();
  await expect(works.locator(".ek-plate:visible")).toHaveCount(0);
  await expect(works.locator(".case-title h3 a:visible")).toHaveCount(4);
  await expect(works.locator(".quiet-screenshot-trigger:visible")).toHaveCount(4);
  await expect(works.locator(".capture-crop:visible")).toHaveCount(0);
  await expect(works.locator(".project-result strong:visible")).toHaveCount(4);
  const collapsedHeights = await works.filter({hasNot: page.locator('details[open]')}).evaluateAll(rows => rows.map(el => el.getBoundingClientRect().height));
  expect(collapsedHeights.length).toBe(3);
  expect(Math.max(...collapsedHeights)).toBeLessThan(145);
  await expect(works.first().locator("dl")).toBeVisible();
  await index.press("ArrowLeft");
  await expect(works.locator(".ek-plate:visible")).toHaveCount(4);
  await expect(works.first().locator("dl")).toBeVisible();
});

test("the artwork lens responds to arrow keys and touch, then resets on close", async ({ page, isMobile }) => {
  await page.goto("/");
  const open = page.getByRole("button", { name: "View artwork · The Foundry" });
  await open.press("Enter");
  const viewer = page.getByRole("dialog", { name: "The Foundry" });
  const magnify = viewer.getByRole("button", { name: "Magnify" });
  await magnify.click();
  const lens = viewer.locator(".art-lens");
  await expect(lens).toBeVisible();
  const start = (await lens.boundingBox())!;
  expect(start.width).toBeGreaterThan(70);
  await page.keyboard.press("ArrowRight");
  await expect.poll(async () => (await lens.boundingBox())!.x).toBeGreaterThan(start.x);
  if (isMobile) {
    const detail = await lens.evaluate(el => {
      const style = getComputedStyle(el, "::before");
      return { width: parseFloat(style.width), image: style.backgroundImage, height: parseFloat(style.height) };
    });
    expect(detail.width).toBe(page.viewportSize()!.width);
    expect(detail.height).toBeGreaterThan(start.height);
    expect(detail.image).toContain("foundry.webp");
    await viewer.locator(".art-print").tap({ position: { x: 12, y: 12 } });
    await expect.poll(async () => (await lens.boundingBox())!.x).toBeLessThan(start.x);
  }
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.press("Enter");
  await expect(magnify).toHaveAttribute("aria-pressed", "false");
  await expect(lens).toHaveCount(0);
});

test("artwork control stays clear of the recorded figures for either verdict", async ({ page }) => {
  await page.goto("/#project-work");
  const section = page.locator("#project-work");
  const title = section.getByRole("button", { name: /Under the Lens/ });
  const figures = section.getByRole("navigation", { name: "Synthetic rebate results" });
  const width = page.viewportSize()!.width;
  for (const w of [width, 768]) {
    await page.setViewportSize({ width: w, height: 900 });
    for (const verdict of ["Ship it", "Hold for review"]) {
      await section.getByText(verdict, { exact: true }).click();
      await expect(section.locator("details[open] p")).toContainText("11¢");
      const button = (await title.boundingBox())!;
      const image = (await section.locator(":scope > img").boundingBox())!;
      const figuresTop = (await figures.boundingBox())!.y;
      expect(button.y + button.height).toBeLessThanOrEqual(figuresTop);
      // A grid image spanning the demo rows will crop out the penny.
      expect(Math.abs(image.y + image.height - figuresTop)).toBeLessThan(1);
    }
  }
});

test("the replay compares both retries and announces the selected result", async ({ page }) => {
  await page.goto("/#recorded-replay");
  const replay = page.locator("#recorded-replay");
  await expect(replay.getByRole("row", { name: /Retry status/ }).getByRole("cell")).toHaveText(["200", "201"]);
  await expect(replay.getByRole("heading", {name: "What did the database keep?"})).toBeVisible();
  await expect(replay.getByRole("row", { name: /sameOrder/ }).getByRole("cell")).toHaveText(["true", "false"]);
  await expect(replay.getByRole("row", { name: /Orders saved/ }).getByRole("cell")).toHaveText(["1", "Not run"]);
  await expect(replay.getByRole("row", { name: /Stock check/ }).getByRole("cell")).toHaveText(["Matched", "Not run"]);
  await expect(replay.getByRole("row", { name: /Cart items/ }).getByRole("cell")).toHaveText(["0", "Not run"]);
  await expect(replay.getByRole("link", {name: "Download JSON"})).toHaveAttribute("href", "/evidence/order-once.json");
  const first = replay.getByRole("row", {name:/First status/});
  for (const [button, result] of [["Injected defect", "A second order was created."], ["Healthy control", "The original order was returned."]]) {
    const toggle = replay.getByRole("button", { name: button });
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(replay.locator('[aria-live="polite"] h3')).toHaveText(result);
    const selected = button === "Injected defect" ? 1 : 0;
    await expect(first.getByRole("cell")).toHaveText(["201", "201"]);
    await expect(first.getByRole("cell").nth(selected)).toHaveCSS("box-shadow", "none");
    for (const row of await replay.locator(".retry-change").all()) {
      await expect(row.getByRole("cell").nth(selected)).not.toHaveCSS("box-shadow", "none");
      await expect(row.getByRole("cell").nth(1-selected)).toHaveCSS("box-shadow", "none");
    }
  }
});

test("the homepage rebate demonstration can be repaired and replayed", async ({ page }) => {
  await page.goto("/#rebate-bench");
  const bench = page.getByRole("region", { name: "Simulate the rounding repair" });
  const reading = bench.locator(".price-comparison");
  await expect(reading).toContainText("10¢ paid on $1.05");
  await expect(reading).toContainText("500 prices");
  await bench.getByRole("button", { name: "Apply repair" }).click();
  await expect(reading).toContainText("11¢ paid on $1.05");
  await expect(bench.getByRole("status")).toContainText("fixed all 500 underpayments");
  await expect(bench.locator(".price-proof b")).toHaveText(["10¢","11¢","0"]);
  const undo = bench.getByRole("button", { name: "Undo repair" });
  await undo.press("Enter");
  await expect(reading).toContainText("10¢ paid on $1.05");
  await expect(bench.getByRole("button", { name: "Apply repair" })).toBeFocused();
  await expect(page.locator(".atlas-header[data-floating]")).toBeInViewport();
});

test("the brass lettering supports bounded keyboard and pointer rotation", async ({ page }) => {
  await page.goto("/#casting");
  const mark = page.getByRole("slider", { name: /Rotate the eAI lettering/ });
  await mark.press("End");
  await mark.press("ArrowRight");
  await expect(mark).toHaveAttribute("aria-valuenow", "46");
  await mark.press("Home");
  await expect(mark).toHaveAttribute("aria-valuetext", "46 degrees left");
  const box = await mark.boundingBox();
  if (!box) throw new Error("The lettering is missing");
  await page.mouse.move(box.x + box.width * 0.25, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height / 2, { steps: 5 });
  await page.mouse.up();
  await expect(mark).toHaveAttribute("aria-valuetext", /degrees right/);
});

test("inspect each affected price by pointer or keyboard without changing the recorded study", async ({ page }) => {
  await page.goto("/#rebate-bench");
  const bench = page.locator("#rebate-bench");
  const grid = bench.getByRole("slider", { name: "Inspect affected price" });
  const reading = bench.locator(".price-comparison");
  await expect(grid).toHaveAttribute("aria-valuenow", "6");
  await expect(bench.locator(".beam-price text")).toHaveText("10.5¢");
  await bench.getByRole("spinbutton", { name: "Go to price" }).fill("212");
  await bench.getByRole("button", {name:"Go", exact:true}).click();
  await expect(grid).toBeFocused();
  await expect(grid).toHaveAttribute("aria-valuetext", /price 212 of 500, .* paid, .* owed/);
  await grid.press("Home");
  await expect(reading).toContainText("0¢ paid on $0.05");
  await expect(bench.getByRole("button", { name: "Previous affected price" })).toBeDisabled();
  await grid.press("ArrowRight");
  await expect(reading).toContainText("2¢ paid on $0.25");
  await grid.press("End");
  await expect(reading).toContainText("998¢ paid on $99.85");
  await expect(bench.getByRole("button", { name: "Next affected price" })).toBeDisabled();
  await bench.getByRole("button", { name: "Apply repair" }).click();
  await expect(reading).toContainText("999¢ paid on $99.85");
  const box = (await grid.boundingBox())!;
  // First row, first price in the central bank.
  const point = { x: box.width * 42.5 / 104, y: 4 };
  if (await page.evaluate(() => navigator.maxTouchPoints > 0)) await grid.tap({ position: point });
  else await grid.click({ position: point });
  await expect(grid).toHaveAttribute("aria-valuenow", "201");
  await expect(reading).toContainText("401¢ paid on $40.05");
  await bench.getByRole("button", { name: "Previous affected price" }).click();
  await expect(reading).toContainText("399¢ paid on $39.85");
  await expect(page.locator("#project-work .sweep strong")).toHaveText(["10,001", "500", "0"]);
});

test("the sundial, slider and recorded checkout table share a single selection", async ({ page }) => {
  await page.goto("/#checkout-replay");
  const arc = page.locator(".retry-arc g:last-of-type");
  const slide = page.getByRole("slider", { name: "Slide to compare" });
  await expect(arc).toBeHidden();
  await page.locator(".arc-switch").click();
  await expect(arc).toBeVisible();
  await expect(slide).toHaveValue("1");
  await expect(page.locator("#recorded-replay [aria-live]")).toContainText("A second order was created.");
  await slide.press("Home");
  await expect(arc).toBeHidden();
  await expect(page.getByRole("button", { name: "Healthy control" })).toHaveAttribute("aria-pressed", "true");
  await slide.press("ArrowRight");
  await expect(arc).toBeVisible();
  await expect(page.locator("#recorded-replay [aria-live]")).toContainText("Retry status 201");
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({width, height: 900});
    const action = (await page.locator(".arc-switch").boundingBox())!;
    const caption = (await page.locator("#checkout-replay figcaption").boundingBox())!;
    const order = (await arc.boundingBox())!;
    if (width <= 760) {
      const scene = (await page.locator("#checkout-replay figure > img").first().boundingBox())!;
      const content = (await page.locator("#checkout-replay .heritage-row-content").boundingBox())!;
      expect(scene.y + scene.height).toBeLessThanOrEqual(content.y + 1);
    }
    expect(action.y + action.height + 12).toBeLessThanOrEqual(caption.y);
    expect(order.y + order.height).toBeLessThan(action.y);
  }
});

test("project navigation exposes the same destinations and dismisses with Escape", async ({ page }) => {
  await page.goto(route);
  const mast = page.locator(".project-mast");
  await expect(mast).toHaveCount(1);
  if (page.viewportSize()!.width > 760) {
    await expect(mast).toBeHidden();
    return;
  }
  const menu = mast.getByRole("button", { name: "Menu" });
  const links = mast.getByRole("navigation", { name: "Main navigation" });
  await expect(mast.getByRole("link", { name: /dAI Learning Studio/ })).toHaveAttribute("href", "/study");
  await menu.press("Enter");
  await expect(links).toBeVisible();
  await expect(links.getByRole("link", { name: "Projects", exact: true })).toHaveAttribute("href", "/engineering/projects");
  await expect(links.getByRole("link").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(links).toBeHidden();
});

test("quiet artwork reclaims the foundry space and motion preferences stop the lighting", async ({ page }) => {
  await page.goto("/");
  const workshop = page.locator(".foundry-stage");
  await expect(workshop).toBeVisible();
  await page.locator("#settings-toggle").click();
  await page.locator("#site-settings .learning-comfort > summary").click();
  await page.getByLabel("Quiet artwork").check();
  await page.getByLabel("Reduce decorative motion").check();
  await expect(workshop).toBeHidden();
  await expect(page.locator("html")).toHaveAttribute("data-decorative-motion", "reduced");
  await page.getByLabel("Quiet artwork").uncheck();
  await expect(workshop).toBeVisible();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-decorative-motion", "reduced");
  await page.mouse.move(180, 220);
  await expect.poll(() => page.locator(".atlas-hero").evaluate(hero => ({
    active: hero.getAnimations({subtree:true}).filter(a => a.playState === "running").length,
    light: (hero as HTMLElement).style.getPropertyValue("--light-x"),
  }))).toEqual({ active: 0, light: "" });
});
test("recorded case screens expand at their native width within the page", async ({page}) => {
  for (const [slug, selector] of [["settlementlab", "#console"], ["agent-reliability-lab", ".lab-preview"]]) {
    await page.goto("/engineering/" + slug);
    const screen = page.locator(selector + " .study-capture");
    const actualSize = screen.getByRole("checkbox", {name:"Actual size"});
    const image = screen.getByRole("img");
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((node:HTMLImageElement) => node.decode());
    await expect(screen.getByRole("link")).toHaveAttribute("href", (await image.getAttribute("src"))!);
    await actualSize.focus();
    await page.keyboard.press("Space");
    await expect(actualSize).toBeChecked();
    expect(await image.evaluate((node:HTMLImageElement) => node.clientWidth === node.naturalWidth)).toBe(true);
    expect(await screen.getByRole("region").evaluate(node => node.scrollWidth > node.clientWidth)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await actualSize.uncheck();
    expect(await screen.getByRole("region").evaluate(node => node.scrollWidth === node.clientWidth)).toBe(true);
  }
});
