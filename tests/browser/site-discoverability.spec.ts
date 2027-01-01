import {test,expect,type Page} from '@playwright/test';
async function finalizeMetric(page:Page){
 await page.waitForFunction(()=>performance.getEntriesByName('first-contentful-paint').length>0);
 await page.waitForFunction(()=>document.querySelector<HTMLImageElement>('.atlas-landscape')?.complete);
 await page.waitForTimeout(150);
 // Flush actual browser measurements by simulating document hiding; metric values are never mocked.
 await page.evaluate(()=>{Object.defineProperty(document,'visibilityState',{configurable:true,get:()=> 'hidden'});window.dispatchEvent(new Event('visibilitychange'));});
 await page.waitForTimeout(150);
}
import AxeBuilder from '@axe-core/playwright';

test('public crawler files include case studies and exclude personal routes',async({request})=>{
 const robots=await request.get('/robots.txt');expect(robots.status()).toBe(200);expect(robots.headers()['content-type']).toContain('text/plain');const text=await robots.text();expect(text).toContain('Sitemap: https://www.eai.engineering/sitemap.xml');expect(text).toContain('Disallow: /recruiters/');
 const sitemap=await request.get('/sitemap.xml');expect(sitemap.status()).toBe(200);const xml=await sitemap.text();
 for(const route of ['/engineering/order-once','/engineering/claim-twice','/engineering/settlementlab','/privacy'])expect(xml).toContain('https://www.eai.engineering'+route);
 for(const route of ['/api/','/recruiters','/your-space','/study/account'])expect(xml).not.toContain('<loc>https://www.eai.engineering'+route);
});

test('homepage canonical, profile data and route-specific sharing previews are served to crawlers',async({request})=>{
 for(const path of ['/','/engineering','/engineering/tour','/engineering/projects','/engineering/order-once','/engineering/claim-twice','/engineering/settlementlab','/study/reading','/study']) {
  const response=await request.get(path,{headers:{'User-Agent':'LinkedInBot'}});expect(response.status()).toBe(200);const html=await response.text();
  const canonical=html.match(/rel="canonical" href="([^"]+)"/);expect(canonical).not.toBeNull();expect(new URL(canonical![1]).href).toBe(new URL(path,'https://www.eai.engineering').href);
  expect(html).toContain('property="og:title"');expect(html).toContain('name="twitter:card" content="summary_large_image"');
  const match=html.match(/property="og:image" content="([^"]+)"/);expect(match).not.toBeNull();
  const shareImage=new URL(match![1]);expect(shareImage.origin).toBe('https://www.eai.engineering');
  const image=await request.get(shareImage.pathname+shareImage.search);expect(image.status()).toBe(200);expect(image.headers()['content-type']).toMatch(/^image\//);const imageBody=await image.body();expect(imageBody.byteLength).toBeGreaterThan(1000);expect(imageBody.byteLength).toBeLessThan(5*1024*1024);
  expect(image.headers()['content-type']).toContain('image/png');
  expect(imageBody.readUInt32BE(16)).toBeGreaterThanOrEqual(1200);expect(imageBody.readUInt32BE(20)).toBeGreaterThanOrEqual(627);
  if(path==='/'){expect(html).toContain('"@type":"ProfilePage"');expect(html).toContain('"name":"Erdal Kilic"');}
  if(path.includes('order-once'))expect(html).toContain('order-once-share.png');
  if(path.includes('claim-twice'))expect(html).toContain('claim-twice-share.png');
  if(path.includes('settlementlab'))expect(html).toContain('/social/settlement-card');
 }
});

test('recruiter overview offers three direct demos, source repositories and evidence anchors',async({page,request})=>{
 await page.goto('/engineering/tour');await expect(page.locator('.tour-review-grid')).toBeHidden();
 await page.getByText('Preview all three projects',{exact:true}).click();
 const cards=page.locator('.tour-review-grid article');await expect(cards).toHaveCount(3);
 for(let i=0;i<3;i++){
  const card=cards.nth(i);await expect(card.getByRole('link',{name:'Source ↗',exact:true})).toHaveAttribute('href',/^https:\/\/github.com\/kilicerdal\//);
  const evidence=await card.getByRole('link',{name:'Evidence →',exact:true}).getAttribute('href');expect(evidence).toMatch(/#evidence$/);
  const response=await request.get(evidence!.split('#')[0]);expect(response.status()).toBe(200);expect(await response.text()).toContain('id="evidence"');
 }
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('skip link stays on homepage and mobile menu returns focus on Escape',async({page},info)=>{
 await page.goto('/');const skip=page.getByRole('link',{name:'Skip to main content',exact:true});await skip.focus();await skip.press('Enter');await expect(page.locator('#hero-title')).toBeFocused();await expect(page).toHaveURL(/\/#hero-title$/);
 if(info.project.name==='mobile'){
  const menu=page.getByRole('button',{name:/^Menu/});await menu.focus();await menu.press('ArrowDown');await expect(menu).toHaveAttribute('aria-expanded','true');await expect(page.locator('#atlas-nav a').first()).toBeFocused();await page.keyboard.press('Escape');await expect(menu).toBeFocused();await expect(menu).toHaveAttribute('aria-expanded','false');
  await menu.click();
  const nav=page.locator('#atlas-nav');
  await expect(nav).toBeVisible();
  // Tap the exposed page below the open index. Its links can now cover the jump navigation.
  const bottom=await nav.evaluate(el=>el.getBoundingClientRect().bottom);
  expect(bottom+8).toBeLessThan(page.viewportSize()!.height);
  await page.touchscreen.tap(5,bottom+8);
  await expect(menu).toHaveAttribute('aria-expanded','false');
  await expect(page).toHaveURL(/\/#hero-title$/);
 }
});

test('homepage passes accessibility checks with reduced motion and visible keyboard focus',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();expect(results.violations).toEqual([]);
 const link=page.locator('.home-jump-nav a').first();await link.focus();expect(await link.evaluate(el=>getComputedStyle(el).outlineStyle)).toBe('solid');
 expect(await page.locator('.threshold').evaluate(el=>getComputedStyle(el).scrollBehavior)).toBe('auto');
});

test('atlas drawing is deferred until near the viewport while its accessible content is present',async({page})=>{
 await page.goto('/');const map=page.locator('.ai-philosophy .map');await expect(map).not.toHaveAttribute('data-connections','ready');await expect(page.locator('#ai-atlas-title')).toHaveText('Intelligence, connected.');
 await page.goto('/#about');const disclosure=page.locator('#about details.main-architecture-toggle');if(!await disclosure.evaluate((node:HTMLDetailsElement)=>node.open))await disclosure.locator('summary').click();await map.scrollIntoViewIfNeeded();await expect(map).toHaveAttribute('data-connections','ready');await expect(map.locator('path').first()).toHaveAttribute('d',/^M/);
 await page.getByRole('button',{name:'Retrieval path',exact:true}).click();await expect(page.locator('[data-node="runtime"]')).toHaveClass(/dim/);
});

test('performance intake rejects cross-site, extra private fields, invalid values and oversized data',async({request,baseURL})=>{
 expect((await request.get('/api/performance')).status()).toBe(405);
 expect((await request.post('/api/performance',{headers:{origin:baseURL!},data:{metric:'LCP',value:1234,device:'mobile'}})).status()).toBe(204);
 expect((await request.post('/api/performance',{headers:{origin:'https://other.example'},data:{metric:'LCP',value:1000,device:'mobile'}})).status()).toBe(403);
 for(const data of [{metric:'LCP',value:1000,device:'mobile',message:'must not be logged'},{metric:'CLS',value:-1,device:'mobile'},{metric:'INP',value:'100',device:'desktop'}])expect((await request.post('/api/performance',{headers:{origin:baseURL!},data})).status()).toBe(400);
 expect((await request.post('/api/performance',{headers:{origin:baseURL!},data:'x'.repeat(513)})).status()).toBe(413);
});

test('real performance callback sends only allowlisted data and honors opt-out',async({page})=>{
 await page.addInitScript(()=>{Object.defineProperty(navigator,'webdriver',{get:()=>false});Object.defineProperty(navigator,'doNotTrack',{get:()=>null});Object.defineProperty(navigator,'globalPrivacyControl',{get:()=>false});});
 const events:unknown[]=[];
 await page.route('**/api/performance',async route=>{events.push(route.request().postDataJSON());expect(route.request().headers()['cookie']).toBeUndefined();expect(route.request().headers()['referer']||'').toBe('');await route.fulfill({status:204});});
 await page.goto('/');await finalizeMetric(page);await page.goto('/privacy');
 await expect.poll(()=>events.length).toBeGreaterThan(0);
 await expect(page.locator('.studio-account-card')).toHaveCSS('background-color','rgb(16, 26, 40)');
 for(const event of events)expect(Object.keys(event as object).sort()).toEqual(['context','device','metric','value']);
 await page.getByRole('button',{name:'Disable performance measurement',exact:true}).click();await expect(page.getByRole('region',{name:'Your choice'}).getByRole('status')).toContainText('disabled');
 events.length=0;await page.goto('/');await finalizeMetric(page);await page.goto('/privacy');await page.waitForTimeout(500);expect(events).toEqual([]);
 await expect(page.getByRole('button',{name:'Allow performance measurement',exact:true})).toHaveAttribute('aria-pressed','true');
});

for(const signal of ['dnt','gpc'])test(`performance callback honors ${signal} privacy signal`,async({page})=>{
 await page.addInitScript(kind=>{Object.defineProperty(navigator,'webdriver',{get:()=>false});Object.defineProperty(navigator,'doNotTrack',{get:()=>kind==='dnt'?'1':null});Object.defineProperty(navigator,'globalPrivacyControl',{get:()=>kind==='gpc'});},signal);
 const events:string[]=[];await page.route('**/api/performance',async route=>{events.push(route.request().url());await route.fulfill({status:204});});
 await page.goto('/');await finalizeMetric(page);await page.goto('/privacy');await page.waitForTimeout(500);expect(events).toEqual([]);
});

test('browser performance events reach the actual same-origin intake without cookies or referrer',async({page,context,baseURL})=>{
 await context.addCookies([{name:'synthetic_privacy_fixture',value:'not-a-real-session',url:baseURL!}]);
 await page.addInitScript(()=>{Object.defineProperty(navigator,'webdriver',{get:()=>false});Object.defineProperty(navigator,'doNotTrack',{get:()=>null});Object.defineProperty(navigator,'globalPrivacyControl',{get:()=>false});});
 const statuses:number[]=[];
 page.on('request',request=>{if(request.url().endsWith('/api/performance')){expect(request.headers()['cookie']).toBeUndefined();expect(request.headers()['referer']||'').toBe('');}});
 page.on('response',response=>{if(response.url().endsWith('/api/performance'))statuses.push(response.status());});
 await page.goto('/');await finalizeMetric(page);await expect.poll(()=>statuses.length).toBeGreaterThan(0);expect(statuses.every(status=>status===204)).toBe(true);
});

test('performance samples distinguish reports after app navigation without sending the route',async({page})=>{
 await page.addInitScript(()=>{Object.defineProperty(navigator,'webdriver',{get:()=>false});Object.defineProperty(navigator,'doNotTrack',{get:()=>null});Object.defineProperty(navigator,'globalPrivacyControl',{get:()=>false});});
 const events:{context:string;[key:string]:unknown}[]=[];
 await page.route('**/api/performance',async route=>{events.push(route.request().postDataJSON());await route.fulfill({status:204});});
 await page.goto('/');await page.locator('.footer-destinations').getByRole('link',{name:'Website privacy',exact:true}).click();await expect(page).toHaveURL(/\/privacy$/);
 await page.evaluate(()=>{Object.defineProperty(document,'visibilityState',{configurable:true,get:()=> 'hidden'});window.dispatchEvent(new Event('visibilitychange'));});
 await expect.poll(()=>events.some(event=>event.context==='after-navigation')).toBe(true);
 for(const event of events){expect(Object.keys(event).sort()).toEqual(['context','device','metric','value']);expect(['home-so-far','after-navigation']).toContain(event.context);expect(JSON.stringify(event)).not.toContain('/privacy');}
});

test('the directory and guided tour use the same artwork for each project', async ({ page }) => {
  await page.goto('/engineering/projects');
  const gallery = page.locator('.main-directory article');
  const projects = await gallery.evaluateAll(rows => rows.map(row => ({
    title: row.querySelector('h2')?.textContent,
    src: row.querySelector<HTMLImageElement>('.project-art img')?.src
  })));
  expect(projects.length).toBeGreaterThanOrEqual(7);
  expect(new Set(projects.map(project => project.src)).size).toBe(projects.length);
  await gallery.locator('img').evaluateAll((images: HTMLImageElement[]) => Promise.all(images.map(image => {
    image.loading = 'eager';
    return image.decode();
  })));
  await page.getByRole('searchbox', {name: 'Search projects'}).fill('synthetic ledger');
  await expect(gallery).toHaveCount(1);
  await expect(gallery.locator('h2')).toHaveText('SettlementLab');

  await page.goto('/engineering/tour');
  await page.getByText('Preview all three projects',{exact:true}).click();
  const cards = page.locator('.tour-review-grid article');
  await expect(cards).toHaveCount(3);
  for (const card of await cards.all()) {
    const title = await card.locator('h2').textContent();
    const image = card.locator('.project-art img');
    await expect(image).toBeVisible();
    expect(await image.evaluate(img => (img as HTMLImageElement).src))
      .toBe(projects.find(project => project.title === title)?.src);
  }
});

test('the chapter picker keeps focus and scroll targets clear of the floating header', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/#rebate-bench');
  await page.evaluate(()=>document.fonts.ready);
  const header = page.locator('.atlas-header[data-floating]');
  const menu = header.locator('.atlas-menu');
  await menu.press('ArrowDown');
  const links = header.locator('#atlas-nav a');
  await expect(links.first()).toBeFocused();
  await page.keyboard.press('End');
  await expect(links.last()).toBeFocused();
  await page.keyboard.press('Home');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(header.locator('a[href="#engineering"]')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#engineering')).toBeFocused();
  await expect(menu).toHaveAccessibleName('Menu');
  await expect(menu).toHaveAccessibleDescription('Current section · Cases');
  expect(await page.evaluate(() => document.querySelector('#engineering')!.getBoundingClientRect().top >=
    document.querySelector('.atlas-header')!.getBoundingClientRect().bottom)).toBe(true);

  const link = page.locator('.main-project .ek-plate').first();
  await link.evaluate(el=>el.scrollIntoView({block:'center'}));
  await expect(link).toBeInViewport();
  const y = await page.evaluate(()=>scrollY);
  await link.click();
  await expect(page).toHaveURL(/\/engineering\//);
  await expect(page.locator('.engineering-collection main').first()).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/#engineering$/);
  await expect(link).toBeInViewport();
  await expect.poll(()=>page.evaluate(()=>scrollY)).toBeCloseTo(y,0);
});

test('the foundry and chapter previews fit portrait, landscape, tablet and wide screens', async ({page}, info) => {
  const sizes = info.project.name==='mobile' ? [[320,568],[390,844],[667,375],[844,390]] : [[820,1180],[1440,900],[1920,1080]];
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await page.evaluate(()=>document.fonts.ready);
  for (const [width,height] of sizes) {
    await page.setViewportSize({width,height});
    await page.evaluate(()=>scrollTo(0,0));
    const hero = page.locator('.atlas-hero');
    await expect(hero.locator('.primary')).toBeInViewport({ratio:1});
    expect(await hero.evaluate(el=>{
      const title=el.querySelector('h1')!.getBoundingClientRect();
      const action=el.querySelector('.primary')!.getBoundingClientRect();
      return title.top>=document.querySelector('.atlas-header')!.getBoundingClientRect().bottom &&
        title.bottom<=action.top && document.documentElement.scrollWidth<=innerWidth;
    }), 'foundry layout at '+width).toBe(true);
    await hero.locator('img.atlas-landscape').evaluate((e:HTMLImageElement)=>e.decode());
    await page.screenshot({path:'artifacts/engineering-story/foundry-'+width+'.png'});
    await page.locator('#rebate-bench').evaluate(el=>el.scrollIntoView());
    const menu = page.locator('.atlas-header[data-floating] .atlas-menu');
    await menu.click();
    const picker = page.locator('#atlas-nav.is-open');
    await expect(picker).toBeVisible();
    await expect(picker.locator('img')).toHaveCount(8);
    await picker.locator('img').evaluateAll((images: HTMLImageElement[])=>Promise.all(images.map(img=>img.decode())));
    expect(await picker.evaluate(el=>el.scrollWidth<=el.clientWidth+1 && el.getBoundingClientRect().bottom<=innerHeight+1),
      'chapter menu at '+width).toBe(true);
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
  }
});

test('bronze masks track the image crop and respect the motion preference', async ({page, isMobile, hasTouch}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/');
  const hero=page.locator('.atlas-hero');
  const glints=hero.locator('.foundry-light rect');
  await expect(glints).toHaveCount(3);
  await expect(glints.first()).toHaveCSS('animation-name','polish');
  // Firefox emulates touch and a narrow viewport without WebKit's isMobile flag.
  const touch = isMobile || hasTouch;
  const sizes=touch ? [[390,844],[667,375]] : [[1440,900],[820,1180]];
  for(const [width,height] of sizes){
    await page.setViewportSize({width,height});
    await page.evaluate(()=>document.fonts.ready);
    const offset=await hero.evaluate(el=>{
      const image=el.querySelector('.atlas-landscape')!;
      const style=getComputedStyle(image);
      const frame=image.getBoundingClientRect();
      const light=el.querySelector('.foundry-light')!.getBoundingClientRect();
      const fit=style.objectFit==='contain'?Math.min:Math.max;
      const width=fit(frame.width,frame.height*1860/846);
      const x=frame.left+(frame.width-width)*parseFloat(style.objectPosition)/100;
      return Math.max(Math.abs(x-light.left),Math.abs(light.width-width),
        Math.abs(frame.top+frame.height/2-light.top-light.height/2));
    });
    expect(offset, 'letter highlight registration at '+width).toBeLessThan(1);
  }
  if(touch){
    await hero.dispatchEvent("pointermove", {pointerType:"touch", clientX:515, clientY:160});
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(resolve)));
    expect(await hero.evaluate(el=>getComputedStyle(el).getPropertyValue("--glint"))).toBe("");
  }else{
    await hero.hover({position:{x:580,y:240}});
    await expect.poll(()=>hero.evaluate(el=>Number(getComputedStyle(el).getPropertyValue('--glint')))).toBeGreaterThan(0);
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(glints.first()).toHaveCSS('opacity','0');
  await expect.poll(()=>hero.evaluate(el=>getComputedStyle(el).getPropertyValue('--glint'))).toBe('');
});

test('the release decision, evidence and controls are legible on narrow screens', async ({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await page.evaluate(()=>document.fonts.ready);
  await page.setViewportSize({width:390,height:844});
  await expect(page.getByText('Hold for review',{exact:true}).first()).toBeInViewport({ratio:1});
  const labels=page.locator('.sweep span,.sweep a,.bench-controls span,.rebate-bench figcaption,.retry-compare,.main-replay-panel .main-result-label');
  expect(await labels.evaluateAll(els=>els.map(el=>parseFloat(getComputedStyle(el).fontSize)).every(n=>n>=13))).toBe(true);
  for (const control of await page.locator('.rebate-bench figcaption :is(button,[role=slider])').all()) {
    expect((await control.boundingBox())!.height).toBeGreaterThanOrEqual(48);
  }
  await page.setViewportSize({width:667,height:375});
  const plate=await page.locator('#project-work > img').boundingBox();
  expect(Math.abs(plate!.y+plate!.height-(await page.locator('.sweep').boundingBox())!.y)).toBeLessThan(1);
  await expect(page.locator('.ek-routes svg')).toHaveCount(3);
  await expect(page.locator('#contact .contact-desk-topics svg')).toHaveCount(3);
});

test('clearing project filters restores every result and focuses search', async ({ page }) => {
  await page.goto('/engineering/projects');
  const search = page.getByRole('searchbox', { name: 'Search projects' });
  const results = page.locator('.main-directory article');
  const categories = page.getByRole('group', { name: 'Project category' });
  const all = categories.getByRole('button', { name: 'All', exact: true });
  await expect(all).toHaveAttribute('aria-pressed', 'true');
  const total = await results.count();
  await categories.getByRole('button', { name: 'Healthcare' }).click();
  await search.fill('health');
  await expect(all).toHaveAttribute('aria-pressed', 'false');
  const reset = page.getByRole('button', { name: 'Clear filters', exact: true });
  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(search).toBeFocused();
  await expect(search).toHaveValue('');
  await expect(all).toHaveAttribute('aria-pressed', 'true');
  await expect(results).toHaveCount(total);
  await expect(reset).toBeHidden();
});

test('each tour stop shows its own artwork and Back restores the prior image', async ({ page }) => {
  await page.goto('/engineering/tour');
  const stop = page.locator('#tour-current-stop');
  const plate = stop.locator('.tour-plate img');
  const images = new Set<string>();
  for (let i = 1; i <= 5; i++) {
    if (i > 1) await stop.getByRole('button', { name: /Next stop/ }).click();
    await expect(stop.getByRole('status')).toContainText('Stop ' + i + ' of 5');
    await expect(plate).toBeVisible();
    images.add(await plate.evaluate(async (image: HTMLImageElement) => {
      await image.decode();
      return image.currentSrc;
    }));
  }
  expect(images.size).toBe(5);
  await page.goBack();
  await expect(stop.getByRole('status')).toContainText('Stop 4 of 5');
  await expect(plate).toHaveJSProperty('currentSrc', [...images][3]);
});

test('project search matches card text and survives a visit to a project', async ({page}) => {
  await page.goto('/engineering/projects');
  await page.getByRole('button',{name:'Healthcare',exact:true}).click();
  const search = page.getByRole('searchbox',{name:'Search projects'});
  await search.fill('payment rule');
  const result = page.locator('.main-directory article');
  await expect(result).toHaveCount(1);
  await result.getByRole('link',{name:'Healthcare Quality Lab'}).click();
  await expect(page).toHaveURL(/private-lab/);
  await page.goBack();
  await expect(search).toHaveValue('payment rule');
  await page.reload();
  await expect(page.getByRole('button',{name:'Healthcare',exact:true})).toHaveAttribute('aria-pressed','true');
  await expect(result).toHaveCount(1);
  await expect(result).toContainText('payment rule');
});

test('a cross-room topic links public collections and closes by keyboard', async ({page}) => {
  const requests:string[]=[];
  page.on('request',request=>requests.push(request.url()));
  await page.goto('/study');
  const open = page.getByRole('button',{name:/Search across rooms/});
  await open.click();
  const dialog=page.getByRole('dialog',{name:'Across the Studio'});
  await dialog.getByRole('button',{name:'Light',exact:true}).click();
  for(const href of ['/study/art/painting/monet-01','/study/reading/5230','/study/curiosity/discoveries/photoelectric-effect','/study/nobel/1921-einstein']){
    await expect(dialog.locator('a[href="'+href+'"]')).toBeVisible();
  }
  const search=dialog.getByRole('searchbox');
  await expect(search).toBeFocused();
  // Preserve original capitalization and highlight only the matching title text.
  await search.fill('sUnrIsE');
  await expect(dialog.locator('mark').first()).toHaveText('Sunrise');
  await expect(dialog.getByRole('link',{name:/Impression, Sunrise/}).first()).toBeVisible();
  await search.fill('Light');
  const paintings=dialog.locator("section").filter({hasText:"Impression, Sunrise"});
  const more=paintings.getByRole("button",{name:/Show more/});
  await more.press("Enter");
  await expect(paintings.getByRole("link").nth(3)).toBeFocused();
  await search.fill('draft-private-test-7318');
  await expect(dialog.getByRole('status')).toContainText('No matches');
  await search.fill('cEzanne');
  await expect(dialog.getByRole('link',{name:/Paul Cézanne/}).first()).toBeVisible();
  expect(requests.some(url=>url.includes('draft-private-test-7318'))).toBe(false);
  await search.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
});

test('changing studio focus view keeps a keyboard route back to the menu',async ({page})=>{
  await page.goto('/study');
  const menu=page.locator('#study-menu-toggle');
  const more=page.locator('#study-more-toggle');
  if(await menu.isVisible()) await menu.click();
  await more.click();
  const focus=page.getByRole('button',{name:'Focus view',exact:true});
  await expect(focus).toBeEnabled();
  await focus.press('Enter');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded','false');
  await menu.press('Enter');
  await expect(more).toBeVisible();
});

test('a browser history write limit leaves project filtering usable',async ({page})=>{
  await page.goto('/engineering/projects');
  const search=page.getByRole('searchbox',{name:'Search projects'});
  // First establish a working filter before simulating a browser write limit.
  // This also allows WebKit to finish installing the app router's history hooks.
  const healthcare=page.getByRole('button',{name:'Healthcare',exact:true});
  await healthcare.click();
  await expect(healthcare).toHaveAttribute('aria-pressed','true');
  await expect(page).toHaveURL(/#category=Healthcare/);
  await page.evaluate(()=>{
    const original=history.replaceState.bind(history);
    history.replaceState=(state,title,url)=>{
      if(state===null && String(url).startsWith('/engineering/projects')){
        document.documentElement.dataset.filterBlocked='yes';
        throw new DOMException('Too many writes','SecurityError');
      }
      original(state,title,url);
    };
  });
  await search.fill('payment rule');
  await expect(page.locator('html')).toHaveAttribute('data-filter-blocked','yes');
  await expect(search).toHaveValue('payment rule');
  await expect(page.locator('.main-directory article')).toHaveCount(1);
  await page.getByRole('button',{name:'Clear filters',exact:true}).click();
  await expect(search).toHaveValue('');
  await expect(page.locator('.main-directory article')).toHaveCount(7);
});

test('only the focused Studio doorway catches the light', async ({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/study');
  const rooms=page.locator('#learning-rooms section');
  await expect(rooms).toHaveCount(3);
  for(const index of [0,1,2]){
    await rooms.nth(index).getByRole('link').first().focus();
    await expect.poll(()=>rooms.locator('.shelf-scene').evaluateAll(scenes=>
      scenes.map(scene=>getComputedStyle(scene,'::before').opacity)
    )).toEqual([0,1,2].map(i=>i===index?'1':'0'));
  }
});

test('a room preview follows the selected doorway and returns focus on close', async ({page})=>{
  await page.goto('/study');
  const trigger=page.getByRole('button',{name:'Room map',exact:true});
  await trigger.click();
  const plan=page.getByRole('dialog',{name:'Learning Studio map'});
  for (const [name,path] of [['Art Room','art'],['Reading Room','reading'],['Nobel Stories','nobel'],['Writing Studio','writing']]) {
    const room=plan.getByRole('button',{name,exact:true});
    await room.click();
    await expect(room).toHaveAttribute('aria-pressed','true');
    await expect(plan.getByRole('link')).toHaveAttribute('href','/study/'+path);
    await expect.poll(()=>plan.locator('img').evaluate((img:HTMLImageElement)=>img.complete&&img.naturalWidth>0)).toBe(true);
    expect(await plan.evaluate(element=>element.scrollWidth<=element.clientWidth+1)).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await page.getByRole('button',{name:/Search across rooms/}).click();
  const dialog=page.getByRole('dialog',{name:'Across the Studio'});
  await dialog.getByRole('button',{name:'Light',exact:true}).click();
  await dialog.getByRole('link',{name:'Jump to Paintings'}).click();
  await expect(dialog.getByRole('link',{name:/Impression, Sunrise/})).toBeFocused();
});

test('the ruler, optics, receipt and price map preserve the selected price through a repair', async ({page})=>{
  await page.goto('/');
  const ruler=page.getByRole('group',{name:'Inspect three consecutive prices'});
  for(const price of ['$1.04','$1.06','$1.05']){
    const control=ruler.getByRole('button',{name:price});
    await expect(control).toHaveAccessibleDescription(price==='$1.05'
      ? 'The original tests skipped this price.'
      : 'The original test passed at this price.');
    await control.click();
    await expect(ruler.locator('output')).toHaveText(price==='$1.05'?'Missing test':'Passing test');
  }
  const bench=page.locator('#rebate-bench');
  await bench.getByRole('button',{name:/Rounding/}).click();
  await expect(bench.locator('.bench-explanation')).toContainText('Half even');
  await expect(bench.locator('.price-map')).toHaveAccessibleName(/500 mismatches/);
  await expect(bench.locator('.price-map svg:visible')).toHaveCount(1);
  await bench.getByRole('slider').press('End');
  await expect(bench.locator('.slip')).toContainText('$99.85');
  const field=bench.locator('.price-map svg:visible');
  const marker=field.locator('g[transform]').first();
  // The last missing cent is in a different column in each layout.
  const [x,y]=await marker.evaluate(el=>{
    const point=(el as SVGGElement).transform.baseVal.getItem(0).matrix;
    return [point.e,point.f];
  });
  const [width,height]=await field.locator('rect.mismatches').evaluate(el=>[
    Number(el.getAttribute('width')),Number(el.getAttribute('height')),
  ]);
  expect(Math.floor(y/5)*(width/5)+Math.floor(x/5)).toBe(9985);
  await expect(field.locator('path[vector-effect]')).toHaveAttribute('d',`M0 ${y}H${width}M${x} 0V${height}`);
  await bench.getByRole('button',{name:/Apply repair/}).click();
  await expect(bench.locator('.price-map')).toHaveAccessibleName(/0 mismatches.*99\.85/);
  await expect(bench.locator('.slip .whole').last()).toHaveText('0¢');
  await bench.getByRole('button',{name:/Undo repair/}).click();
  await expect(bench.locator('.slip .whole').last()).toHaveText('1¢');
});

test('practice navigation stays full width and its saved draft note clears the button', async ({page}) => {
  await page.goto('/study/journeys/practice');
  const nav=page.locator('.studio-nav').first();
  await expect(nav).toBeVisible();
  const viewport=page.viewportSize()!.width;
  if (viewport >= 1140) {
    await expect(page.getByRole('link',{name:'Reading Room', exact:true}).first()).toBeVisible();
    expect((await nav.boundingBox())!.width).toBeGreaterThan(760);
  }
  const save=page.locator('.workshop-save');
  await expect(save).toContainText('Your drafts resume here after saving');
  if (viewport < 600) {
    const button=await save.getByRole('button').first().boundingBox();
    const note=await save.getByText(/Your drafts resume here/).boundingBox();
    expect(note!.y).toBeGreaterThanOrEqual(button!.y + button!.height - 1);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
