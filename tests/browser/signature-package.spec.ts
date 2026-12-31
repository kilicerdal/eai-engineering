import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('homepage leads with proof and features project illustrations and destinations',async({page})=>{
 await page.goto('/');
 const ids=await page.locator('main.threshold .heritage-row').evaluateAll(es=>es.map(e=>e.querySelector('img')?.getAttribute('src')));
 await expect(page.locator('.ek-plate img')).toHaveCount(4);expect(ids[0]).toContain('measure-of-time');expect(ids.length).toBeGreaterThanOrEqual(8);
 await expect(page.locator('.home-start-choices')).toHaveCount(0);
 await expect(page.getByRole('link',{name:'Try eAI in two minutes →',exact:true})).toBeVisible();
 await page.locator('.quiet-chapter').first().locator(':scope > summary').click();await page.locator('.problem-other-starts > summary').click();await expect(page.getByRole('heading',{name:'What brings you here?'})).toBeVisible();
 await expect(page.locator('.main-project')).toHaveCount(4);
 await expect(page.locator('.main-project').filter({hasText:'AI Agent Reliability Lab'})).toHaveCount(1);
 for(const article of await page.locator('.main-project').all()){await article.locator('.main-project-story > summary').click();await expect(article.locator('dt')).toHaveText(['Problem','Decision','Evidence','Limitation']);}
});
test('two-minute introduction compares recorded outcomes without API calls',async({page})=>{
 const mutations:string[]=[];page.on('request',r=>{if(r.method()==='POST')mutations.push(r.url());});
 await page.goto('/start/two-minutes');await page.getByRole('radio',{name:'Return the original order',exact:true}).check();await page.getByRole('button',{name:'Inspect the recorded result →'}).click();
 await expect(page.getByRole('heading',{name:'The original order was returned.'})).toBeVisible();await page.getByRole('button',{name:'Injected defect',exact:true}).click();await expect(page.getByRole('heading',{name:'A second order was created.'})).toBeVisible();
 await page.getByRole('button',{name:'Keep the distinction →'}).click();await expect(page.getByRole('link',{name:'Follow the complete case →'})).toBeVisible();expect(mutations).toEqual([]);
});
test('curiosity essentials stay calm and every advanced control remains reachable',async({page})=>{
 await page.goto('/study/curiosity');await expect(page.getByRole('button',{name:'Reveal the fact',exact:true})).toBeVisible();
 await expect(page.getByRole('button',{name:'Interests',exact:true})).toBeHidden();await page.getByRole('button',{name:'Explore',exact:true}).click();await expect(page.getByRole('button',{name:'Interests',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Interests',exact:true}).click();await expect(page.getByRole('region',{name:'Your curiosity interests'})).toBeVisible();await page.getByRole('button',{name:'Close interests',exact:true}).click();
 await page.getByRole('button',{name:'Explore',exact:true}).click();await page.getByRole('button',{name:'Reveal the fact',exact:true}).click();await page.getByText('More discovery actions',{exact:true}).click();await expect(page.getByRole('button',{name:'Add to collection',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'♡ Save discovery',exact:true}).click();await expect(page.getByRole('button',{name:'♥ Saved',exact:true})).toBeVisible();await page.reload();await expect(page.getByRole('button',{name:'♥ Saved',exact:true})).toBeVisible();
});
test('path cards and books precede optional orientation',async({page})=>{
 await page.goto('/study/certifications');await expect(page.getByRole('link',{name:'AWS Cloud Practitioner →',exact:true})).toBeVisible();
 expect(await page.locator('.cert-hub-body').evaluate(e=>{const cards=e.querySelector('a[href="/study/certifications/cloud-practitioner"]'),help=e.querySelector('.cert-provenance');return !!cards&&!!help&&!!(cards.compareDocumentPosition(help)&Node.DOCUMENT_POSITION_FOLLOWING);})).toBe(true);
 await page.goto('/study/reading');await expect(page.getByRole('navigation',{name:'Reading Room destinations'})).toBeVisible();expect(await page.locator('.rr-home-body').evaluate(e=>e.firstElementChild?.id)).toBe('books');
});
const reviewPages = [
  ['home', '/'],
  ['curiosity', '/study/curiosity'],
  ['reading', '/study/reading'],
  ['certification', '/study/certifications'],
  ['intro', '/start/two-minutes'],
] as const;

// Isolate each viewport so fifteen full-page captures never share a single test deadline.
for (const width of [390, 1440, 1920]) {
  test(`review package fits ${width}px with accessible introduction`, async ({page}, testInfo) => {
    await page.setViewportSize({width, height: 1000});
    for (const [id, path] of reviewPages) {
      await test.step(`Check and capture ${path}`, async () => {
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), id).toBe(true);
        await page.screenshot({
          path: `artifacts/signature/${testInfo.project.name}/${id}-${width}.png`,
          animations: 'disabled',
          fullPage: true,
        });
      });
    }
    await expect(page.locator('.signature-case')).toBeVisible();
    const audit = await new AxeBuilder({page}).include('.signature-case').withTags(['wcag2a','wcag2aa']).analyze();
    expect(audit.violations).toEqual([]);
  });
}

test('four gallery investigations show the chosen evidence and retain each selection in the index', async ({page})=>{
  await page.goto('/#engineering');
  const works = page.locator('.main-project');
  const cases = [
    ['Did the retry create another order?', 'HTTP 201 → 200', 'Duplicate fault', 'HTTP 201 → 201'],
    ['Replay the claim', 'HTTP 201 · 1 stored', 'Edit & retry', 'HTTP 409 · 1 stored'],
    ['Check both cash entries', '−$7736.04 / +$7736.04', 'Move 1¢ extra', '−$7736.05 / +$7736.05'],
    ['Compare the citations', '11 of 12 supported', 'Reuse evidence', '10 of 12 supported'],
  ];
  const outcomes = [
    ['Original order','Different order'],
    ['Lost','Withheld'],
    ['$7736.04','$7736.05'],
    ['11 of 12','10 of 12'],
  ];
  for (const [i,[summary, initial, selection, next]] of cases.entries()) {
    const study = works.nth(i);
    await study.getByText(summary, {exact:true}).click();
    const reading = study.locator('.case-trial strong:visible');
    const pair = study.locator('.case-delta:visible b');
    await expect(pair).toHaveCount(2);
    await expect(pair.last()).toHaveText(outcomes[i][0]);
    await expect(reading).toHaveText(initial);
    if (!i) {
      await expect(study.locator('.retry-verdict:visible')).toHaveText('Original order returned');
      await expect(study.locator('.case-trial div:visible')).toContainText('sameOrder = true');
    }
    await study.getByText(selection, {exact:true}).click();
    await expect(reading).toHaveText(next);
    await expect(pair.last()).toHaveText(outcomes[i][1]);
    if (!i) {
      await expect(study.locator('.retry-verdict:visible')).toHaveText('A different order was created.');
      await expect(study.locator('.case-trial div:visible')).toContainText('sameOrder = false');
    }
    await expect(study.getByRole('radio',{name:selection})).toBeChecked();
    if (i === 2) await expect(study.locator('.case-trial div:visible')).toContainText('Illustration');
  }
  await page.getByRole('radio',{name:'Gallery',exact:true}).press('ArrowRight');
  await expect(works.last().locator('details')).toHaveAttribute('open','');
  for (const [i,[,,choice,next]] of cases.entries()) {
    const study = works.nth(i);
    await study.locator('summary').press('Enter');
    await expect(works.locator('details[open]')).toHaveCount(1);
    await expect(study.locator('.case-trial strong:visible')).toHaveText(next);
    await expect(study.getByRole('radio', {name:choice})).toBeChecked();
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test('screenshot magnification supports keyboard panning and resets after closing', async ({page})=>{
  await page.goto('/#engineering');
  const windows = page.getByRole('button',{name:/Enlarge screenshot/});
  await expect(windows).toHaveCount(4);
  for (const window of await windows.all()) {
    await expect(window).toHaveAccessibleName(/Enlarge screenshot/);
    const crop = window.locator('.capture-crop');
    const cropWidth = (await crop.boundingBox())!.width;
    expect(cropWidth).toBeGreaterThan(90);
    expect((await window.locator('img').boundingBox())!.width).toBeGreaterThan(cropWidth * 3);
    await expect(window.locator('b')).toBeVisible();
  }
  const trigger = windows.first();
  await trigger.click();
  const dialog = page.getByRole('dialog');
  const zoom = dialog.getByRole('button',{name:'Zoom in'});
  await expect(dialog.locator('img')).toHaveAttribute('src', '/collection/playwright-case.webp');
  await zoom.click();
  const view = dialog.getByRole('region',{name:/Enlarged screenshot/});
  await expect.poll(()=>view.evaluate(e=>e.scrollWidth > e.clientWidth)).toBe(true);
  await view.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(()=>view.evaluate(e=>e.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await trigger.click();
  await expect(zoom).toHaveAttribute('aria-pressed','false');
  await expect(dialog.locator('.case-capture img')).toHaveCSS('object-fit','contain');
});
