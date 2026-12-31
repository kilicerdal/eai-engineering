import { expect, test } from '@playwright/test';

test('recorded retry and delivery controls update their drawings with motion reduced', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/engineering/order-once#predict');
  await expect(page.locator('.gear-question')).toBeVisible();
  await page.getByRole('radio', { name: /Return the existing order/ }).check();
  await page.getByRole('button', { name: /Reveal recorded result/ }).click();
  await expect(page.locator('.gear-reuse')).toBeVisible();
  await page.getByRole('button', { name: 'Injected duplicate defect' }).click();
  await expect(page.locator('.plate-alt')).toBeVisible();
  await expect(page.locator('.turn-cog').first()).toHaveCSS('transition-duration', '0s');
  await page.goto('/engineering/claim-twice#delivery');
  for (const [index, state] of ['loss', 'success', 'conflict'].entries()) {
    await page.locator('#delivery .failure-mode-switch button').nth(index).click();
    await expect(page.locator('.claim-' + state)).toBeVisible();
    await expect(page.locator('.linked-metrics dd').nth(1)).toHaveText('1');
  }
});

test('reconciliation and citation views stay tied to their recorded cases', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/engineering/settlementlab#oracle');
  const comparison = page.locator('.study-switch');
  await expect(comparison.locator('figcaption')).toContainText('$7,736.04');
  await comparison.getByRole('button', { name: /Shares/ }).press('Enter');
  await expect(comparison.locator('figcaption')).toContainText('76 NOVA shares');
  await page.goto('/engineering/agent-reliability-lab#model-comparison');
  await expect(comparison.locator('.plate-base')).toHaveText('16 / 16');
  await comparison.getByRole('button', { name: 'Luna' }).press('Enter');
  await expect(comparison.locator('.plate-alt')).toHaveText('7 / 16');
  await expect(comparison.locator('.dim-facet')).toHaveCount(9);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('the bridge spans the directory and case navigation shares the title margin', async ({page})=>{
  await page.setViewportSize({width:1440,height:900});
  await page.goto('/engineering/projects');
  const gallery = page.locator('.main-directory');
  const span = await gallery.locator('[data-project=settlement] .project-art').boundingBox();
  expect(span!.width).toBeCloseTo((await gallery.boundingBox())!.width, 0);
  await page.goto('/engineering/order-once');
  for(const width of [1440,390]) {
    await page.setViewportSize({width,height:900});
    const left = (await page.locator('.project-cover h1').boundingBox())!.x;
    const nav = page.locator(width===390 ? '.failure-header nav' : '.failure-brand');
    for (const element of [nav,page.locator('#predict figcaption'),page.locator('.case-register')]) {
      expect((await element.boundingBox())!.x).toBeCloseTo(left, 0);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  for (const card of await page.locator('.case-report > .failure-evidence-grid pre').all()) {
    await expect(card.locator('mark')).toHaveCount(1);
    await expect(card.locator('mark')).toContainText('sameOrder');
  }
});
