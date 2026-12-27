import {test,expect} from '@playwright/test';import AxeBuilder from '@axe-core/playwright';
const personalKey='dai-art-personal-v1',galleryKey='dai-art-gallery-v1';
test('gallery remembers the browsing page after visiting a work and offers mood routes',async({page})=>{
 await page.goto('/study/art');await page.getByRole('button',{name:'Next →',exact:true}).click();await expect(page.getByText('Page 2 of 11',{exact:true})).toBeVisible();await page.locator('.art-tile h3 a').first().click();await page.getByRole('link',{name:'← Back to your results',exact:true}).click();await expect(page.getByText('Page 2 of 11',{exact:true})).toBeVisible();
 await page.locator('.art-browse > summary').click();await page.getByLabel('Mood · a suggested route').selectOption('Peaceful');await expect(page.locator('.art-tile')).toHaveCount(10);await page.getByRole('button',{name:'Clear choices',exact:true}).click();await expect(page.locator('.art-count').filter({hasText:/^124 works · Showing 1–12$/})).toBeVisible();
});
test('short visit ends clearly after three works without changing saved paintings',async({page})=>{
 await page.goto('/study/art/trail/five-minutes');await expect(page.getByText('Painting 1 of 3',{exact:true})).toBeVisible();await page.getByRole('button',{name:'Save to My Gallery +',exact:true}).click();await page.getByRole('button',{name:'Next painting →',exact:true}).click();await expect(page.getByText('Painting 2 of 3',{exact:true})).toBeVisible();await page.getByRole('button',{name:'Next painting →',exact:true}).click();await page.getByRole('button',{name:'Finish this visit',exact:true}).click();await expect(page.getByRole('heading',{name:'One detail is enough to take away.'})).toBeVisible();expect(JSON.parse((await page.evaluate(k=>localStorage.getItem(k),galleryKey))!).ids).toEqual(['leonardo-01']);
});
test('notes collections next visit and full backup survive navigation and reload',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('existing-book-check','unchanged'));
 await page.goto('/study/art/painting/leonardo-01');await page.getByText('Write about this painting',{exact:true}).click();await page.getByText('Keep a thought or plan your next visit',{exact:true}).click();await page.getByLabel('What caught your eye?').fill('The soft edge around her mouth.');await page.getByRole('button',{name:'Save note',exact:true}).click();await page.getByLabel('New collection name').fill('Edges I noticed');await page.getByRole('button',{name:'Create collection',exact:true}).click();await page.getByRole('button',{name:'Make this my next visit',exact:true}).click();await page.getByRole('button',{name:'Save to My Gallery +',exact:true}).click();
 await page.goto('/study/art?view=gallery#collection');await expect(page.locator('.art-resume')).toContainText('Mona Lisa');await page.getByText('My private notes · 1',{exact:true}).click();await expect(page.getByText('The soft edge around her mouth.',{exact:true})).toBeVisible();await page.getByText('Personal collections · 1',{exact:true}).click();await expect(page.getByRole('heading',{name:'Edges I noticed',exact:true})).toBeVisible();await page.locator('.art-personal-library').getByText('Backup, restore & viewing history',{exact:true}).click();const downloadPromise=page.waitForEvent('download');await page.getByRole('button',{name:'Download Art Room backup ↓',exact:true}).click();const download=await downloadPromise;await download.saveAs('artifacts/art-room/v11-backup.json');expect(await page.evaluate(()=>localStorage.getItem('existing-book-check'))).toBe('unchanged');await page.reload();expect(JSON.parse((await page.evaluate(k=>localStorage.getItem(k),personalKey))!).notes['leonardo-01']).toBe('The soft edge around her mouth.');
});
test('restore previews first, merges old gallery downloads and preserves unrelated notes',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('existing-work-check','keep'));
 await page.goto('/study/art?view=gallery#collection');await page.getByText('Backup, restore & viewing history',{exact:true}).click();await page.getByLabel('Preview an Art Room backup').setInputFiles({name:'old-gallery.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({version:1,ids:['monet-01']}))});await expect(page.getByRole('region',{name:'Restore preview'})).toBeVisible();expect(await page.evaluate(k=>localStorage.getItem(k),galleryKey)).toBeNull();await page.getByRole('button',{name:'Merge this backup',exact:true}).click();await expect(page.locator('.art-tile h3')).toHaveText('Impression, Sunrise');expect(await page.evaluate(()=>localStorage.getItem('existing-work-check'))).toBe('keep');await page.getByLabel('Preview an Art Room backup').setInputFiles({name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{not json')});await expect(page.getByRole('alert').filter({hasText:/cannot be read safely/})).toBeVisible();expect(JSON.parse((await page.evaluate(k=>localStorage.getItem(k),galleryKey))!).ids).toEqual(['monet-01']);
});
test('guided markers are optional and quiet viewing and larger text persist',async({page})=>{
 const artRoom=page.locator('main.art-room');
 const textSize=page.getByLabel('Text size',{exact:true});
 await page.goto('/study/art/painting/leonardo-01');
 await page.getByRole('button',{name:'Where should I look?',exact:true}).click();
 await expect(page.locator('.art-image-marker')).toHaveCount(3);
 await page.locator('.art-image-marker').first().click();
 await expect(page.locator('.art-marker-caption')).toContainText('hands');
 await page.screenshot({path:'artifacts/art-room/v11-guided-painting.png',fullPage:true});
 await page.getByRole('button',{name:'Look first, read second',exact:true}).click();
 await expect(page.getByRole('heading',{name:'What catches your eye?',exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'What am I looking at?',exact:true})).toBeHidden();
 await page.getByText('Viewing comfort',{exact:true}).click();
 await textSize.selectOption('1.3');
 await page.getByRole('button',{name:'Quiet viewing',exact:true}).click();
 await expect(page.getByRole('button',{name:'Leave quiet viewing',exact:true}).last()).toBeVisible();
 await page.reload();
 // Streaming can retain the loading fallback's <main> before hydration restores preferences.
 await expect(artRoom).toBeVisible();
 await expect(textSize).toBeEnabled();
 await expect(textSize).toHaveValue('1.3');
 await expect(artRoom).toHaveClass(/art-focused/);
 await expect(artRoom).toHaveCSS('--art-text-scale','1.3');
 await expect(page.locator('main')).toHaveCount(1);
 await page.getByRole('button',{name:'Leave quiet viewing',exact:true}).last().click();
 await expect(artRoom).not.toHaveClass(/art-focused/);
});
test('sensitive works have a notice before the image and concern reports open drafts only',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('dai-art-personal-v1',JSON.stringify({version:1,notes:{},collections:[],recent:[],next:null,textSize:1,focus:false,notices:true,hideSensitiveImages:true})));await page.goto('/study/art/painting/goya-03');await expect(page.locator('.art-main-painting .art-subject-gate')).toBeVisible();await expect(page.locator('.art-view-trigger img')).toHaveCount(0);await page.getByRole('button',{name:'Show this painting',exact:true}).click();await expect(page.locator('.art-view-trigger img')).toHaveCount(1);await page.getByText('Looking tools & artwork record',{exact:true}).click();await page.getByText('Report a factual or image concern',{exact:true}).click();await page.getByLabel('What should we check?').fill('Please check this record.');await expect(page.getByRole('link',{name:'Open concern email draft ↗'})).toHaveAttribute('href',/^mailto:hello@eai.engineering\?/);
});
test('comparison keeps whole images and painter profile has a credited portrait and five moments',async({page})=>{
 await page.goto('/study/art/compare?left=turner-05&right=monet-01');await expect(page.getByLabel('First painting',{exact:true})).toHaveValue('turner-05');await expect(page.getByLabel('Second painting',{exact:true})).toHaveValue('monet-01');await expect(page.locator('.art-compare-grid img')).toHaveCount(2);expect(await page.locator('.art-compare-grid img').first().evaluate(e=>getComputedStyle(e).objectFit)).toBe('contain');await page.goto('/study/art/painter/vermeer');await expect(page.locator('.art-artist-header figcaption').filter({hasText:'Possible self-portrait of Vermeer · identification uncertain'})).toBeVisible();await page.getByText('Five moments · a life and selected works',{exact:true}).click();await expect(page.locator('.art-life-timeline li')).toHaveCount(5);
});
for(const route of ['/study/art','/study/art/painting/leonardo-01','/study/art/compare','/study/art/trail/five-minutes','/study/art/painter/monet'])test(`phone layout and accessibility ${route}`,async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto(route);await expect(page.locator('main.art-room')).toBeVisible();await expect(page.locator('main')).toHaveCount(1);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);expect((await new AxeBuilder({page}).include('main').withTags(['wcag2a','wcag2aa']).analyze()).violations).toEqual([]);await page.screenshot({path:'artifacts/art-room/v11-'+route.replaceAll('/','-')+'-phone.png',fullPage:true});
});
