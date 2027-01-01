import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import data from '../../data/knowledge/opening-stories.json';
const href=(s:typeof data.stories[number])=>(s.collection==='nobel'?'/study/nobel':'/study/curiosity/discoveries')+'/'+s.slug;
test('both collection entrances show all stories and preserve linked reading paths',async({page})=>{for(const collection of ['discoveries','nobel']){const path=collection==='nobel'?'/study/nobel':'/study/curiosity/discoveries';await page.goto(path);if(collection==='nobel'){await expect(page.locator('.nobel-index > a')).toHaveCount(18);await page.getByRole('button',{name:'Illustrated stories'}).click();}await expect(page.locator('.knowledge-story-card')).toHaveCount(collection==='nobel'?18:5);await page.getByRole('link',{name:'Explore the stories',exact:true}).click();await expect(page).toHaveURL(/#opening-stories$/);const firstHref=await page.locator('.knowledge-card-copy h3 a').first().getAttribute('href');const first=data.stories.find(s=>href(s)===firstHref)!;await page.locator('.knowledge-card-copy h3 a').first().click();await expect(page).toHaveURL(new RegExp(href(first)+'$'));await expect(page.getByRole('heading',{level:1})).toHaveText(collection==="discoveries"?first.name:first.title);if(first.pair){const companion=data.stories.find(s=>s.slug===first.pair)!;await page.locator(`.knowledge-breadcrumb a[href="${href(companion)}"]`).click();await expect(page).toHaveURL(new RegExp(href(companion)+'$'));}}});
for(const s of data.stories)test(`${s.slug}: detailed sections, timeline, contributors and citations are navigable`,async({page})=>{await page.goto(href(s));await expect(page.locator('.knowledge-essay-section')).toHaveCount(s.sections.length);await expect(page.locator('.knowledge-timeline>ol>li')).toHaveCount(s.timeline.length);await expect(page.locator('.knowledge-people>article')).toHaveCount(s.people.length);
  const missing = await page.locator('.knowledge-citations a').evaluateAll(links =>
    links.map(link => (link as HTMLAnchorElement).hash)
      .filter(hash => !hash || document.querySelectorAll('#references ' + hash).length !== 1));
  expect(missing).toEqual([]);
  const contentsDetails=page.locator('.knowledge-contents details');await page.locator('.knowledge-contents summary').click();await expect(contentsDetails).toHaveAttribute('open','');const contents=page.getByRole('navigation',{name:'Story contents'});await expect(contents.getByRole('link',{name:'Follow the timeline',exact:true})).toBeVisible();await contents.getByRole('link',{name:'Follow the timeline',exact:true}).click();await expect(page).toHaveURL(/#timeline$/);await expect(page.locator('#timeline')).toBeInViewport();await page.locator('.knowledge-citations a').first().click();await expect(page).toHaveURL(/#source-/);const id=new URL(page.url()).hash;await expect(page.locator(id)).toBeInViewport();await expect(page.locator(id+' a')).toHaveAttribute('target','_blank');if(s.pair){const pair=data.stories.find(p=>p.slug===s.pair)!;await expect(page.locator(`.knowledge-breadcrumb a[href="${href(pair)}"]`)).toHaveAttribute('href',href(pair));}else{await expect(page.locator('.knowledge-breadcrumb a[href="/study/glossary"]')).toHaveCount(1);}});
test('the photon comparison separates intensity from energy and works from the keyboard',async({page,browserName})=>{await page.goto('/study/curiosity/discoveries/photoelectric-effect#threshold');const model=page.locator('.knowledge-model');await expect(model.locator('[role=status]')).toContainText('no emitted electrons');const frequency=model.getByRole('button',{name:'Raise the frequency',exact:true});await frequency.focus();await page.keyboard.press('Enter');await expect(frequency).toHaveAttribute('aria-pressed','true');await expect(model.locator('[role=status]')).toContainText('two emission events');await expect(model.getByText('1 unit',{exact:true})).toBeVisible();await page.keyboard.press(browserName==='webkit'?'Alt+Tab':'Tab');await page.keyboard.press('Enter');await expect(model.getByRole('button',{name:'Add more light',exact:true})).toHaveAttribute('aria-pressed','true');await expect(model.locator('[role=status]')).toContainText('6');await expect(model.getByText('1 unit',{exact:true})).toBeVisible();await model.getByRole('button',{name:'Below the threshold',exact:true}).click();await expect(model.locator('[role=status]')).toContainText('No emission');});
test('collection and all stories render without overflow, page errors or accessibility violations',async({page},info)=>{test.setTimeout(150000);const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));const pages:Array<[string,string,string]>=[['/study/curiosity/discoveries','discoveries','.knowledge-entrance h1'],['/study/nobel','nobel','.knowledge-entrance h1'],...data.stories.map(s=>[href(s),s.slug,'.knowledge-story-hero h1'] as [string,string,string])];for(const [path,name,heading]of pages){await page.goto(path);await expect(page.locator(heading)).toBeVisible();await expect(page.locator('.room-wayfinding')).toHaveCount(0);await page.waitForLoadState('networkidle');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);const axe=await new AxeBuilder({page}).include('.knowledge-room').withTags(['wcag2a','wcag2aa']).analyze();expect(axe.violations).toEqual([]);await page.screenshot({path:`artifacts/knowledge/${name}-${info.project.name}.png`});if(name==='photoelectric-effect'){await page.locator('.knowledge-model').scrollIntoViewIfNeeded();await page.screenshot({path:`artifacts/knowledge/model-${info.project.name}.png`});}if(name==='1945-penicillin'){await page.locator('#award-record').scrollIntoViewIfNeeded();await page.screenshot({path:`artifacts/knowledge/award-${info.project.name}.png`});await page.locator('#people').scrollIntoViewIfNeeded();await page.screenshot({path:`artifacts/knowledge/people-${info.project.name}.png`});}}expect(errors).toEqual([]);});
test('new entrances preserve the existing discovery collection and Studio navigation',async({page})=>{await page.goto('/study');const rooms=page.getByRole('navigation',{name:'Choose a learning room'});await expect(rooms.getByRole('link',{name:/Nobel Stories/})).toHaveAttribute('href','/study/nobel');await page.goto('/study/curiosity');await expect(page.getByRole('link',{name:'Great Discoveries · read the full stories →',exact:true})).toHaveAttribute('href','/study/curiosity/discoveries');await page.getByRole('link',{name:'Great Discoveries · read the full stories →',exact:true}).click();await expect(page).toHaveURL(/\/study\/curiosity\/discoveries$/);await page.getByRole('navigation',{name:'Discovery and Nobel collections'}).getByRole('link',{name:'Quick discoveries',exact:true}).click();await expect(page.getByRole('heading',{name:'The Curiosity Room',exact:true})).toBeVisible();});
test('enlarged story text reflows and unknown story URLs fail clearly',async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto('/study/curiosity/discoveries/photoelectric-effect');await page.evaluate(()=>document.documentElement.style.fontSize='200%');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);await page.goto('/study/nobel/not-a-real-award');await expect(page.getByRole('heading',{name:'This page isn’t here.'}).first()).toBeVisible();});


test('story and source citations copy by keyboard, uncertainty and prompts are discoverable, print view stays readable',async({page})=>{await page.context().grantPermissions(['clipboard-read','clipboard-write']);await page.goto('/study/nobel/1993-toni-morrison');await expect(page.getByRole('heading',{name:'What remains uncertain?'})).toBeVisible();await expect(page.locator('.knowledge-discussion li')).toHaveCount(3);await expect(page.locator('.knowledge-source-current').first()).toContainText('Content review current');const copy=page.getByRole('button',{name:'Copy story citation'});await copy.focus();await page.keyboard.press('Enter');await expect(page.locator('.knowledge-copy-control [role=status]').first()).toContainText('Citation copied');await expect(page.evaluate(()=>navigator.clipboard.readText())).resolves.toContain('Toni Morrison');const sourceCopy=page.locator('.knowledge-references .knowledge-copy-control button').first();await sourceCopy.focus();await page.keyboard.press('Enter');await expect(page.locator('.knowledge-references .knowledge-copy-control [role=status]').first()).toContainText('Citation copied');await expect(page.evaluate(()=>navigator.clipboard.readText())).resolves.toContain('nobelprize.org');await page.setViewportSize({width:390,height:844});await page.evaluate(()=>document.documentElement.style.fontSize='200%');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);await expect(page.locator('.knowledge-story-hero h1')).toBeVisible();await page.emulateMedia({media:'print'});await expect(page.locator('.knowledge-breadcrumb')).toBeHidden();await expect(page.locator('.knowledge-essay-section').first()).toBeVisible();});
test('manual source verification and the accessible primary-paper replacement are clear',async({page},info)=>{await page.goto('/study/curiosity/discoveries/photoelectric-effect#references');for(const id of ['aps','holton','millikan'])await expect(page.locator(`#source-${id} .knowledge-source-current`).last()).toContainText('Manually verified');await page.locator('#references').scrollIntoViewIfNeeded();await page.screenshot({path:`artifacts/knowledge/manual-source-audit-${info.project.name}.png`});await page.goto('/study/curiosity/discoveries/penicillin#references');const clinical=page.locator('#source-clinical');await expect(clinical.locator('a').first()).toHaveAttribute('href','https://www.jameslindlibrary.org/abraham-ep-chain-e-fletcher-cm-gardner-ad-heatley-ng-jennings-am-florey-hw-1941/');await expect(clinical).toContainText('Link responded · HTTP 200');});

test("featured stories and the discovery index lead directly into the reader", async ({page}) => {
  await page.goto("/study/curiosity/discoveries");
  await expect(page.locator(".discovery-index a")).toHaveCount(5);
  for (const route of ["/study/curiosity/discoveries", "/study/nobel"]) {
    await page.goto(route);
    const feature = page.locator(".knowledge-entrance-art");
    const destination = await feature.getAttribute("href");
    expect(destination?.startsWith(route + "/")).toBe(true);
    await feature.press("Enter");
    await expect(page).toHaveURL(destination!);
    await page.getByRole("link", {name:/One-minute summary/}).click();
    await expect(page.locator("#one-minute")).toBeInViewport();
    const menu = page.locator(".knowledge-contents summary");
    await menu.press("Enter");
    await menu.press("Escape");
    await expect(menu).toBeFocused();
    await menu.press("Enter");
    await page.locator('.knowledge-contents a[href="#timeline"]').press("Enter");
    await expect(page.locator("#timeline")).toBeFocused();
    await expect(page.locator(".knowledge-contents details")).not.toHaveAttribute("open");
    await expect(page.locator('.knowledge-contents a[href="#timeline"]')).toHaveAttribute("aria-current","location");
  }
});

test("expanded story contents keep both ends reachable on a landscape phone", async ({page}) => {
  await page.setViewportSize({width:844,height:390});
  for (const route of ["/study/nobel/1993-toni-morrison", "/study/curiosity/discoveries/plate-tectonics"]) {
    await page.goto(route);
    const contents = page.locator(".knowledge-contents");
    const menu = contents.locator("summary");
    await menu.click();
    await expect(contents.locator("nav")).toBeVisible();
    await page.locator("#story-opening").evaluate(section => section.scrollIntoView({behavior:"instant"}));
    const last = contents.locator("nav a").last();
    await last.focus();
    for (const control of [menu, last, contents.locator('a[href="#knowledge-content"]')]) {
      await expect(control).toBeInViewport({ratio:0.99});
    }
    await last.press("Enter");
    await expect(page.locator("#references")).toBeFocused();
    await expect(contents.locator("nav")).toBeHidden();
  }
});

test("a companion returns to its own collection and retains the original search on return", async ({page}) => {
  await page.goto("/study/nobel");
  await page.getByLabel("Prize field").selectOption("Physics");
  const story = page.locator('.nobel-index a[href="/study/nobel/1921-einstein"]');
  await story.click();
  await expect(page.locator(".knowledge-contents time")).toHaveText("1921");
  const back = page.locator(".knowledge-breadcrumb a").first();
  await expect(back).toHaveAttribute("href", "/study/nobel?field=Physics");
  await page.locator('.knowledge-breadcrumb a[href="/study/curiosity/discoveries/photoelectric-effect"]').click();
  await expect(back).toHaveAttribute("href", "/study/curiosity/discoveries");
  await page.locator('.knowledge-breadcrumb a[href="/study/nobel/1921-einstein"]').click();
  await expect(back).toHaveAttribute("href", "/study/nobel?field=Physics");
  await back.click();
  await expect(page.getByLabel("Prize field")).toHaveValue("Physics");
});

test('each award has a distinct illustrated plate across both layouts and the comparison',async({page})=>{
  await page.goto('/study/nobel');
  const index=page.locator('.nobel-index svg.kn-engraving');
  await expect(index).toHaveCount(18);
  await expect(page.locator('.nobel-index time')).toHaveCount(18);
  const descriptions=await index.evaluateAll(nodes=>nodes.map(node=>node.getAttribute('aria-label')));
  expect(new Set(descriptions).size).toBe(18);
  expect(descriptions.every(Boolean)).toBe(true);
  for(const plate of await index.all()){
    const rendered=await plate.evaluate(node=>(node.children[1] as SVGGraphicsElement).getBBox().width);
    expect(rendered).toBeGreaterThan(100);
  }
  await page.getByRole('button',{name:'Illustrated stories'}).click();
  const cards=page.locator('.knowledge-story-card svg.kn-engraving');
  await expect(cards).toHaveCount(18);
  expect(await cards.evaluateAll(nodes=>nodes.map(node=>node.getAttribute('aria-label')))).toEqual(descriptions);
  await page.locator('summary').filter({hasText:'Compare two achievements'}).click();
  await expect(page.locator('.nobel-compare-grid svg.kn-engraving')).toHaveCount(2);
});

test('all discovery diagrams connect three keyboard-selectable views to cited chapters',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const story of data.stories.filter(s=>s.collection==='discoveries')){
    await page.goto(href(story));
    await expect(page.locator('.kn-chapter>span svg[aria-hidden=true]')).toHaveCount(story.sections.length);
    const diagram=page.locator('#visual-journey');
    const controls=diagram.getByRole('button');
    await expect(controls).toHaveCount(3);
    const descriptions=new Set<string|null>(), captions=new Set<string>();
    for(let i=0;i<3;i++){
      const step=controls.nth(i);
      await step.press('Enter');
      await expect(step).toHaveAttribute('aria-pressed','true');
      await expect(diagram.locator('[aria-pressed=true]')).toHaveCount(1);
      descriptions.add(await diagram.getByRole('img').getAttribute('aria-label'));
      captions.add(await diagram.getByRole('status').innerText());
      const section=await diagram.getByRole('link').getAttribute('href');
      expect(story.sections.map(s=>'#'+s.id)).toContain(section);
      await expect(page.locator(section+' .knowledge-citations a').first()).toHaveAttribute('href',/^#source-/);
    }
    expect(descriptions.size).toBe(3);
    expect(captions.size).toBe(3);
    await diagram.getByRole('link').click();
    await expect(page.locator(new URL(page.url()).hash)).toBeInViewport();
  }
});

test('a footnote exclusive to the optional Curie notes opens its cited reference',async({page})=>{
  await page.goto('/study/nobel/1911-marie-curie');
  await page.locator('#scholarship summary').click();
  const target='#source-curie-credit-study';
  await page.locator('#scholarship a[href="'+target+'"]').first().click();
  await expect(page.locator(target)).toBeInViewport();
  await expect(page.locator(target+' a')).toHaveAttribute('href',data.sources['curie-credit-study'].url);
});
