import { expect, test, type Locator } from "@playwright/test";

async function reference(section: Locator, name: string) {
  await section.scrollIntoViewIfNeeded();
  await section.locator("img").evaluateAll(async nodes => {
    await Promise.all(nodes.map(node => (node as HTMLImageElement).decode()));
  });
  await section.evaluate(async () => { await document.fonts.ready; });
  await expect(section).toHaveScreenshot(name + ".webp");
}

test("dAI learning room shelf", async ({ page, isMobile }) => {
  await page.goto("/study");
  const shelf = page.locator("#learning-rooms");
  await expect(shelf.locator(".shelf-scene img")).toHaveCount(3);
  await reference(isMobile ? shelf.locator("section").nth(1) : shelf, "learning-rooms");
});

test("dAI Art Room portrait", async ({ page, isMobile }) => {
  await page.goto("/study/art");
  const section = page.locator(isMobile ? ".art-entrance" : "#tile-leonardo-01");
  await expect(section.locator("img")).toBeVisible();
  if (!isMobile) await expect(section.getByRole("button", { name: /Save Mona Lisa/ })).toBeEnabled();
  await reference(section, "art-portrait");
});

test("eAI landing headline and actions", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".atlas-landscape")).toBeVisible();
  await reference(page.locator(".atlas-hero"), "foundry");
});

test("Release Intelligence chapter navigation", async ({ page, isMobile }) => {
  await page.goto("/engineering/release-intelligence");
  const bar = page.locator(".chapter-bar");
  // Exercise a real tablet-to-desktop transition after the webfonts are loaded.
  // A cold initial paint can rasterize the sticky labels one pixel off the grid.
  await page.evaluate(async () => {
    await Promise.all([document.fonts.load("13px Plex", "02"), document.fonts.load("14px Inter")]);
    await document.fonts.ready;
  });
  const size = page.viewportSize();
  if (size && !isMobile) {
    // The media query can switch a frame before Chromium recomputes vw units.
    // Verify that the opening has reflowed at each width before jumping.
    const chapterOffset = () => page.locator("#penny").evaluate(element =>
      Math.round(element.getBoundingClientRect().top + window.scrollY),
    );
    const originalOffset = await chapterOffset();
    await page.setViewportSize({ ...size, width: 960 });
    await expect(bar.locator(":scope > .ri-index")).toBeHidden();
    await expect.poll(chapterOffset).not.toBe(originalOffset);
    await page.setViewportSize(size);
    await expect(bar.locator(":scope > .ri-index")).toBeVisible();
    await expect.poll(chapterOffset).toBe(originalOffset);
  }
  await page.locator("#penny").evaluate(element =>
    element.scrollIntoView({ behavior: "instant", block: "start" }),
  );
  await expect(bar.locator("progress")).toHaveAttribute("value", "2");
  if (isMobile) await bar.locator("summary").tap();
  const panel = isMobile ? bar.locator("details > div") : bar;
  await expect(panel.locator(".ri-index:visible a")).toHaveCount(10);
  await reference(panel, "chapter-navigation");
});
