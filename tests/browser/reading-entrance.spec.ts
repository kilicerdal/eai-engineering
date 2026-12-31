import {expect, test} from '@playwright/test';

test.use({viewport:{width:390,height:844},reducedMotion:'reduce'});

test('phone artwork keeps both edges and an edition retains its binding in every shelf view',async({page})=>{
  await page.goto('/study/reading');
  const art=page.locator('.rr-hero-art');
  await expect(art).toBeInViewport({ratio:1});
  // The lamp and open book sit at opposite edges. A narrower cover crop cuts them off.
  const crop=await art.evaluate(async(node:HTMLImageElement)=>{
    await node.decode();
    return (node.clientWidth/node.clientHeight)/(node.naturalWidth/node.naturalHeight);
  });
  expect(crop).toBeGreaterThan(.98);
  await expect(page.getByRole('link',{name:/Enter the library/})).toBeInViewport({ratio:1});
  const covers=page.locator('.rr-book-tiles-grid .rr-binding');
  await expect(covers.first()).toBeVisible();
  const materials=await covers.evaluateAll(nodes=>nodes.map(node=>node.getAttribute('data-material')));
  expect(new Set(materials)).toEqual(new Set(['cloth','leather','paper']));
  await covers.first().getByRole('button').click();
  await expect(page.locator('.rr-book-brief>span')).toHaveAttribute('data-material',materials[0]!);
  await page.keyboard.press('Escape');
  await page.getByRole('button',{name:'List',exact:true}).click();
  const spines=page.locator('.rr-mini-spine');
  await expect(spines).toHaveCount(materials.length);
  expect(await spines.evaluateAll(nodes=>nodes.map(node=>node.getAttribute('data-material')))).toEqual(materials);
});

test('the first reading shows the edition engraving and the opening paragraph on a phone',async({page})=>{
  await page.goto('/study/reading/11');
  const opening=page.locator('#text-p8');
  await expect(opening).toContainText('Alice was beginning');
  await expect(opening).toBeInViewport({ratio:1});
  const heading=page.locator('#text-p7');
  await expect(heading.locator('h2')).toBeInViewport({ratio:1});
  await expect(heading.locator('.rr-engraving use').first()).toHaveAttribute('href','/collection/bookplates.svg#watch');
  await expect(page.getByRole('button',{name:'Chapters & contents'})).toBeInViewport();
  const settings=page.getByRole('button',{name:/Aa · Reading settings/});
  await settings.press('Enter');
  const dialog=page.getByRole('dialog',{name:'Reading settings'});
  for(const label of ['Text size','Line spacing','Theme','Reading width']){
    const field=dialog.getByRole('combobox',{name:label,exact:true});
    await expect(field).toBeInViewport();
    expect(await field.evaluate(node=>node.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
  }
  await dialog.getByLabel('Theme').selectOption('sepia');
  await dialog.getByLabel('Line spacing').selectOption('compact');
  await dialog.getByLabel('Reading width').selectOption('wide');
  await page.keyboard.press('Escape');
  await expect(settings).toBeFocused();
  await expect(page.locator('main.rr-reader')).toHaveAttribute('data-theme','sepia');
  await expect(opening).toBeInViewport({ratio:1});
  await expect(page.locator('main.rr-reader')).toHaveAttribute('data-spacing','compact');
  await expect(page.locator('main.rr-reader')).toHaveAttribute('data-width','wide');
  await page.getByRole('button',{name:'Reading tools'}).click();
  await expect(page.getByRole('button',{name:'Backup & restore'})).toBeVisible();
  await expect(page.getByRole('button',{name:'Bookmarks (0)'})).toBeVisible();
});

test('a whole-story anchor leaves its first sentence in the body text',async({page})=>{
  await page.goto('/study/reading/1952');
  await expect(page.locator('#text-p3 > p')).toContainText('It is very seldom');
  await expect(page.locator('#text-p3 .rr-engraving use').first()).toHaveAttribute('href','/collection/bookplates.svg#trellis');
});
