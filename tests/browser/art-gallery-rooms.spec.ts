import { expect, test } from '@playwright/test';

test('gallery lighting follows the reproduction on direct and cached visits', async ({ page }) => {
  const wall = page.locator('.art-wall');
  const pigment = () => wall.evaluate(element => getComputedStyle(element).getPropertyValue('--art-pigment'));
  await page.goto('/study/art/painting/leonardo-01');
  await expect.poll(pigment).toMatch(/^rgb\(/);
  const first = await pigment();
  await page.reload();
  await expect.poll(pigment).toBe(first);
  await page.goto('/study/art/painting/monet-04');
  await expect.poll(pigment).toMatch(/^rgb\(/);
  expect(await pigment()).not.toBe(first);
  const image = wall.locator('img');
  await expect(image).toHaveCSS('filter', 'none');
  await expect(image).toHaveCSS('object-fit', 'contain');
  await page.goto('/study/art#collection');
  await expect.poll(() => page.locator('#tile-leonardo-01 .art-tile-image')
    .evaluate(e => getComputedStyle(e).getPropertyValue('--art-pigment'))).toBe(first);
});

test('the curator points to one detail without intercepting the image, including on phones', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/study/art/painting/leonardo-01');
  const wall = page.locator('.art-wall');
  const ring = wall.locator('.art-detail-ring');
  await expect(ring).toHaveCount(0);
  await page.getByRole('button', { name: 'Where should I look?' }).click();
  await expect(wall.getByRole('button')).toHaveCount(0);
  const choice = page.getByRole('button', { name: /Detail 1: Hands and support/ });
  await choice.press('Enter');
  await expect(ring).toHaveCount(1);
  await expect(ring).toHaveCSS('pointer-events', 'none');
  await expect(ring).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  const box = await wall.locator('img').boundingBox();
  const target = await ring.boundingBox();
  expect((target!.x + target!.width / 2 - box!.x) / box!.width).toBeCloseTo(.46, 2);
  expect((target!.y + target!.height / 2 - box!.y) / box!.height).toBeCloseTo(.83, 2);
  await page.locator('.art-image-marker').nth(1).press('Enter');
  await expect(ring).toHaveCount(1);
  await expect(page.locator('.art-marker-caption')).toContainText('mouth');
  await page.getByRole('button', { name: 'Hide image markers' }).click();
  await expect(ring).toHaveCount(0);
  await expect(page.locator('.art-marker-caption')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('working tables use local credited works from the same artist and honor viewing preferences', async ({ page }) => {
  await page.goto('/study/art/on-paper#working-tables');
  const links = page.locator('#working-tables a');
  await expect(links).toHaveCount(4);
  await links.first().click();
  const table = page.locator('#working-table');
  await expect(table).toHaveAttribute('open', '');
  await expect(table.locator('img')).toHaveCount(3);
  await expect(table.locator('a[target="_blank"]')).toHaveCount(3);
  await expect(table.locator('figcaption')).toHaveCount(3);
  const paths = await table.locator('img').evaluateAll(images => images.map(image => image.getAttribute('src')));
  expect(paths).toEqual(['/images/art/paper/leonardo-paper-1-thumb.webp', '/images/art/paper/leonardo-paper-2-thumb.webp', '/images/art/leonardo-04-thumb.webp']);
  await page.getByRole('main').getByText('Viewing comfort', { exact: true }).click();
  await page.getByRole('main').getByLabel('Hide sensitive images until I choose to view them').check();
  await page.goto('/study/art/painter/michelangelo#working-table');
  await expect(table.locator('img')).toHaveCount(1);
  await table.getByRole('button', { name: 'View this sheet' }).click();
  await expect(table.locator('img')).toHaveCount(2);
  await table.getByRole('button', { name: 'View this painting' }).click();
  await expect(table.locator('img')).toHaveCount(3);
  await page.goto('/study/art/painter/monet');
  await expect(page.locator('.art-artist-header')).toBeVisible();
  await expect(table).toHaveCount(0);
});

test('gallery rows center uncropped works and attach their labels directly below', async ({page})=>{
  await page.setViewportSize({width: 960, height: 900});
  await page.goto('/study/art#collection');
  const first = page.locator('#tile-leonardo-01');
  await first.scrollIntoViewIfNeeded();
  await expect(first.getByRole('button',{name:/Save Mona Lisa/})).toBeEnabled();
  const pair = page.locator('#tile-leonardo-01 img, #tile-leonardo-02 img');
  await expect(pair).toHaveCount(2);
  const centers = await pair.evaluateAll(async images=>Promise.all(images.map(async node=>{
    const image = node as HTMLImageElement;
    await image.decode();
    const rect = image.getBoundingClientRect();
    return {center:rect.y + rect.height / 2, ratio:rect.width / rect.height, original:image.naturalWidth / image.naturalHeight};
  })));
  expect(centers[0].center).toBeCloseTo(centers[1].center, 0);
  for (const {ratio,original} of centers) expect(ratio).toBeCloseTo(original, 2);
  const wall = await first.locator('.art-tile-image').boundingBox();
  const label = await first.locator('.art-label').boundingBox();
  expect(label!.y).toBeCloseTo(wall!.y + wall!.height, 0);
  await page.goto('/study/art/painting/leonardo-01');
  const credit = page.locator('#work-image figcaption');
  await credit.getByText('Object details and image credit').click();
  await expect(credit.locator('.art-image-credit')).toBeVisible();
});
