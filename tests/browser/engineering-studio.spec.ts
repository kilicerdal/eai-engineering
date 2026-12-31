import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("homepage leads to the dedicated studio and keeps chat and learning distinct", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".main-project")).toHaveCount(4);
  await expect(page.locator(".main-project").filter({ hasText: "AI Agent Reliability Lab" })).toHaveCount(1);
  await expect(page.locator(".atlas-dai-invitation")).toBeVisible();
  const menu = page.locator(".atlas-menu");
  if (await menu.isVisible()) await menu.click();
  const studioLink = page.locator("#atlas-nav").getByRole("link", { name: /^Engineering/ });
  await expect(studioLink).toHaveAttribute("href", "/engineering");
  await studioLink.click();
  await expect(page).toHaveURL(/\/engineering$/);
  await expect(page.locator(".engineering-studio")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Engineering you can inspect." })).toBeVisible();
  await expect(page.locator(".studio-case")).toHaveCount(2);
  await expect(page.locator(".studio-project")).toHaveCount(5);

  await expect(
    page.getByRole("heading", { name: "Intelligence in practice." }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Put an idea to work." }),
  ).toHaveCount(0);
  const studio = page.getByRole("navigation", {
    name: "Engineering Studio navigation",
  });
  const implementations = studio.getByRole("link", { name: /Implementations/ });
  await expect(implementations).toHaveAttribute("href", "#projects");
  await implementations.click();
  await expect(page).toHaveURL(/#projects$/);
  await page
    .locator("#project-0")
    .getByRole("link", { name: "Case study" })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "The claim that arrived twice.",
      level: 1,
      exact: true,
    }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Engineering Studio", exact: true })
    .click();
  await expect(page).toHaveURL(/\/engineering#projects$/);
});

test("workspace deep links preserve keyboard navigation and entered requirements", async ({
  page,
}) => {
  const posts: string[] = [];
  page.on("request", (request) => {
    if (request.method() === "POST") posts.push(request.url());
  });
  await page.route("**/api/ci-status", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({ error: "Local UI test: no external CI request" }),
    }),
  );
  await page.goto("/engineering#ai-test-generator");
  const tab = page.getByRole("tab", { name: "AI-assisted test planning" });
  await expect(tab).toHaveAttribute("aria-selected", "true");
  const input = page.locator("#generator-requirements");
  await input.fill("Synthetic requirements retained when navigating tools.");
  await tab.focus();
  await tab.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Role alignment" })).toBeFocused();
  await expect(
    page.getByRole("tab", { name: "Role alignment" }),
  ).toHaveAttribute("aria-selected", "true");
  await page.getByRole("tab", { name: "Role alignment" }).press("ArrowLeft");
  await expect(input).toHaveValue(
    "Synthetic requirements retained when navigating tools.",
  );
  await page.getByRole("button", { name: "Close workspace" }).click();
  await expect(input).toBeHidden();
  await page.getByRole("button", { name: "Open workspace" }).click();
  await expect(input).toHaveValue(
    "Synthetic requirements retained when navigating tools.",
  );
  expect(posts).toEqual([]);
});

test("legacy tool hashes and project-to-tool connections open the existing workspace", async ({
  page,
}) => {
  await page.goto("/#ai-test-generator");
  await expect(
    page.getByRole("tab", { name: "AI-assisted test planning" }),
  ).toHaveAttribute("aria-selected", "true");
  await page.goto("/engineering#projects");
  await page
    .locator("#project-1")
    .getByRole("link", { name: "Plan tests" })
    .click();
  await expect(page.locator("#generator-requirements")).toBeVisible();
  await expect(
    page.locator("#project-1").getByRole("link", { name: "Repository" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/kilicerdal/playwright-ai-automation",
  );
});

test("studio fits desktop and mobile and passes selected accessibility checks", async ({
  page,
}, info) => {
  await page.goto("/engineering");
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
    path: `artifacts/engineering-story/studio-${info.project.name}.png`,
    fullPage: true,
  });
  await page.goto("/#engineering");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(
    (
      await new AxeBuilder({ page })
        .include("#engineering")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
});

test("project trust workbench switches evidence, compares records, and guides a resettable walkthrough", async ({ page }) => {
  await page.goto("/engineering#projects");
  const workbench = page.locator(".trust-workbench");
  await expect(workbench).toBeVisible();
  const picker = page.getByRole("group", { name: "Choose a project to inspect" });
  const compact=page.viewportSize()!.width<=760;
  const select=picker.getByRole("combobox",{name:"Project",exact:true});
  if(compact){
    await expect(select).toBeVisible();
    await expect(select.locator("option")).toHaveCount(6);
    await expect(picker.getByRole("button")).toHaveCount(0);
  }
  async function choose(name:string) {
    if(compact){
      await select.selectOption({label:name});
      await expect(select.locator("option:checked")).toHaveText(name);
      return;
    }
    const button = picker.getByRole("button", { name, exact: true });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
  }
  for (const name of ["Playwright AI Automation", "AI Healthcare Quality Platform", "SettlementLab", "AI Agent Reliability Lab"]) {
    await choose(name);
    await expect(workbench.getByRole("heading", { name, level: 4 })).toBeVisible();
    await expect(workbench.getByRole("heading", { name: "Check or rerun the record" })).toBeVisible();
  }
  await workbench.getByText("Compare two projects side by side").click();
  await workbench.locator(".trust-compare-controls select").nth(0).selectOption("settlement");
  await expect(workbench.getByRole("columnheader", { name: "SettlementLab" })).toBeVisible();
  await workbench.getByText(/Guided walkthrough/).click();
  await workbench.getByRole("button", { name: "Next step →" }).click();
  await expect(workbench.getByText("STEP 2 OF 4")).toBeVisible();
  await choose("Playwright AI Automation");
  await expect(workbench.getByText("STEP 1 OF 4")).toBeVisible();
  expect((await new AxeBuilder({ page }).include(".trust-workbench").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze()).violations).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("Studio learning guide searches the case library, follows role routes, and opens a shared evidence selection", async ({ page }) => {
  await page.goto("/engineering?evidenceProject=healthcare#trust-workbench");
  const workbench = page.locator("#trust-workbench");
  await expect(workbench.getByRole("heading", { name: "AI Healthcare Quality Platform", level: 4 })).toBeVisible();
  const guide = page.locator("#start-here");
  await expect(guide).toBeVisible();
  const search = guide.getByRole("searchbox", { name: "Search the Engineering Studio" });
  await search.fill("quality healthcare");
  await expect(guide.getByRole("link", { name: "Healthcare Quality Lab illustration" })).toBeVisible();
  await search.fill("");
  await guide.getByRole("button", { name: "I build or evaluate AI systems" }).click();
  await expect(guide.getByRole("link", { name: "AI Agent Reliability Lab", exact: true }).first()).toBeVisible();
  await expect((await new AxeBuilder({ page }).include("#start-here").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze()).violations).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: `artifacts/engineering-story/learning-guide-${page.viewportSize()?.width}-${page.viewportSize()?.height}.png`, fullPage: true });
});

test("planning workspaces offer named synthetic presets, restore local drafts, and return to a blank state", async ({ page }) => {
  await page.goto("/engineering/lab?view=requirements#lab-workspace");
  const requirements = page.locator(".lab-tool");
  await requirements.locator("#requirements-preset").selectOption("1");
  const requirement = requirements.getByLabel("Requirement to review");
  await expect(requirement).toHaveValue(/signed-in reader can download only their own report/);
  await expect(requirements.getByRole("status")).toContainText("Loaded");
  await page.reload();
  await expect(page.locator(".lab-tool").getByLabel("Requirement to review")).toHaveValue(/signed-in reader can download only their own report/);
  await page.locator(".lab-tool").getByRole("button", { name: "Start with a blank draft" }).click();
  await expect(page.locator(".lab-tool").getByLabel("Requirement to review")).toBeEmpty();
  expect((await new AxeBuilder({ page }).include(".lab-tool").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze()).violations).toEqual([]);

  await page.goto("/engineering/lab?view=tradeoff#lab-workspace");
  const tradeoff = page.locator(".lab-tool");
  await tradeoff.locator("#tradeoff-preset").selectOption("0");
  await expect(tradeoff.getByLabel("Option A")).toHaveValue(/one database transaction/);
  await expect(tradeoff.getByLabel("Option B")).toHaveValue(/asynchronous worker/);
  await expect(tradeoff.getByRole("button", { name: "Build review checklist →" })).toBeEnabled();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("Engineering Studio landmarks and the primary investigation routes pass accessibility checks", async ({ page }) => {
  for (const route of ["/engineering", "/engineering/projects", "/engineering/tour", "/engineering/change-story", "/engineering/lab?view=requirements", "/engineering/lab?view=tradeoff"]) {
    await page.goto(route);
    await expect(page.locator("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
    const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(audit.violations, `${route} accessibility violations`).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route} horizontal overflow`).toBe(true);
  }
});

test("engineering case navigation, reproduction routes, and review guide remain accessible on phone and desktop", async ({ page }) => {
  for (const [route, navName] of [
    ["/engineering/order-once", "Case study navigation"],
    ["/engineering/claim-twice", "Case study navigation"],
    ["/engineering/settlementlab", "Case study navigation"],
    ["/engineering/agent-reliability-lab", "AI Reliability Lab sections"],
    ["/engineering/review-guide", ""],
  ]) {
    await page.goto(route);
    if (navName) await expect(page.getByRole("navigation", { name: navName })).toBeVisible();
    await expect(page.locator("main")).toBeVisible();
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(axe.violations, `${route} accessibility violations`).toEqual([]);
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route} horizontal overflow`).toBe(true);
  }
});


test("Studio backgrounds and homepage artwork rows reach both viewport edges on wide displays", async ({ page }, info) => {
  if (info.project.name !== "desktop") return;
  for (const route of ["/", "/engineering"]) {
    await page.goto(route);
    for (const width of [1920, 2560]) {
      await page.setViewportSize({ width, height: 1080 });
      const ids = route === "/" ? ["engineering", "recorded-replay"] : ["case-studies", "projects", "tools"];
      for (const id of ids) {
        const bounds = await page.locator(`#${id}`).evaluate((el, homepage) => {
          // Project sections may use display:contents inside an artwork row.
          // Its row is the full-width surface, not the section's empty CSS box.
          const surface = homepage ? (el.closest(".heritage-row") ?? el) : el;
          const rect = surface.getBoundingClientRect();
          const imageWidth = homepage ? rect.width : parseFloat(getComputedStyle(el, "::before").width);
          return { width: imageWidth, left: rect.left + rect.width / 2 - imageWidth / 2 };
        }, route === "/");
        expect(bounds.width).toBe(width);
        expect(Math.abs(bounds.left)).toBeLessThan(1);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  }
});

test('test result links land on the interactive evidence for each download', async ({page}) => {
  for (const [path, anchor] of [['order-once', 'business-outcomes'], ['claim-twice', 'delivery']]) {
    await page.goto('/engineering');
    const resultLink = page.locator(
      `.studio-case-actions a[href="/engineering/${path}#${anchor}"]`,
    );
    await resultLink.click();
    const evidence = page.locator('#' + anchor);
    await expect(evidence).toBeInViewport();
    const alternate = evidence.getByRole('button').nth(1);
    await alternate.click();
    await expect(alternate).toHaveAttribute('aria-pressed','true');
  }
});

test('new chat and case entry preserve a full history of unsent drafts', async ({page}) => {
  const saved = Array.from({length:30}, (_,i) => ({
    id:`saved-${i}`, title:`Saved ${i}`, mode:'general', messages:[], updatedAt:i, draft:`My draft ${i}`,
  }));
  await page.goto('/');
  await page.evaluate(items => localStorage.setItem('erdal-ai-conversations-v31', JSON.stringify(items)), saved);
  await page.goto('/chat?case=order-once');
  await expect(page.getByText(/You have 30 saved chats/)).toBeVisible();
  const newChat = page.getByRole('button',{name:'+ New chat',exact:true});
  if (!await newChat.isVisible()) await page.getByRole('button',{name:'Show sidebar'}).click();
  await newChat.click();
  await page.reload();
  await expect(page.getByRole('textbox',{name:'Your message'})).toHaveValue('My draft 0');
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('erdal-ai-conversations-v31')!))).toEqual(saved);
});

test('draft-only chats can be searched and the selected draft survives refresh', async ({page}) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('erdal-ai-conversations-v31',JSON.stringify(
    ['First draft','Second draft'].map((draft,i)=>({id:'draft-'+i, mode:'general',title:'New conversation',messages:[],updatedAt:i,draft}))
  )));
  await page.goto('/#ai-assistant');
  await expect(page).toHaveURL(/\/chat$/);
  await expect(page.getByRole('textbox',{name:'Your message'})).toBeEnabled();
  const search = page.getByRole('searchbox',{name:'Search conversations'});
  if (!await search.isVisible()) await page.getByRole('button',{name:'Show sidebar'}).click();
  await search.fill('Second');
  await page.getByRole('button',{name:'Second draft',exact:true}).click();
  await page.reload();
  await expect(page.getByRole('textbox',{name:'Your message'})).toHaveValue('Second draft');
});

test('older tabs preserve a newer saved draft and keep their own edits visible', async ({page, context}) => {
  await page.goto('/chat');
  const draft = page.getByRole('textbox',{name:'Your message'});
  await draft.fill('Starting draft');
  const other = await context.newPage();
  await other.goto('/chat');
  const newer = other.getByRole('textbox',{name:'Your message'});
  await expect(newer).toHaveValue('Starting draft');
  await newer.fill('Latest saved version');
  await draft.fill('My separate edits');
  await expect(page.getByText(/Another tab updated your chats/)).toBeVisible();
  await expect(draft).toHaveValue('My separate edits');
  await other.reload();
  await expect(newer).toHaveValue('Latest saved version');
});

test('damaged chat records survive a reload and remain recoverable', async ({page}) => {
  await page.goto('/');
  await page.evaluate(()=>localStorage.setItem('erdal-ai-conversations-v31','{"partial":'));
  await page.goto('/chat');
  await expect(page.getByText(/Saving is paused to protect it/)).toBeVisible();
  await page.getByRole('textbox',{name:'Your message'}).fill('Temporary work');
  await page.reload();
  await expect(page.getByText(/Saving is paused to protect it/)).toBeVisible();
  expect(await page.evaluate(()=>localStorage.getItem('erdal-ai-conversations-v31'))).toBe('{"partial":');
});

test('unsent CI notes stay with their chat and are cleared on reload',async({page})=>{
  await page.goto('/chat');
  await page.getByRole('combobox',{name:'AI assistant mode'}).selectOption('testing');
  await page.getByLabel('Add context',{exact:true}).click();
  await page.getByText('Analyze a CI log',{exact:true}).click();
  const log=page.getByRole('textbox',{name:'Redacted CI log'});
  await log.fill('Synthetic build log for the first project');
  const newChat=page.getByRole('button',{name:'+ New chat',exact:true});
  if (!await newChat.isVisible()) await page.getByRole('button',{name:'Show sidebar'}).click();
  await newChat.click();
  if (!await log.isVisible()) {
    if (!await page.getByText('Analyze a CI log',{exact:true}).isVisible()) await page.getByLabel('Add context',{exact:true}).click();
    if (!await log.isVisible()) await page.getByText('Analyze a CI log',{exact:true}).click();
  }
  await expect(log).toHaveValue('');
  if (!await newChat.isVisible()) await page.getByRole('button',{name:'Show sidebar'}).click();
  await page.getByRole('button',{name:'New conversation',exact:true}).last().click();
  if (!await log.isVisible()) {
    if (!await page.getByText('Analyze a CI log',{exact:true}).isVisible()) await page.getByLabel('Add context',{exact:true}).click();
    if (!await log.isVisible()) await page.getByText('Analyze a CI log',{exact:true}).click();
  }
  await expect(log).toHaveValue('Synthetic build log for the first project');
  expect(await page.evaluate(()=>localStorage.getItem('erdal-ai-conversations-v31'))).not.toContain('Synthetic build log');
});

test('test generation keeps the previous result and compares revisions from the same scenario',async({page})=>{
  const first='Verify that the cart total reflects the selected item quantity.';
  const second='Verify that a learner can change the study session length.';
  let nextCode='firstResult();';
  let improvePayload:Record<string,string>={};
  await page.route('**/api/generate-test',route=>route.fulfill({status:nextCode?200:503,json:nextCode?{code:nextCode}:{error:'Generation unavailable.'}}));
  await page.route('**/api/improve-test',route=>{
    improvePayload=route.request().postDataJSON();
    return route.fulfill({json:{code:'firstImprovement();'}});
  });
  await page.goto('/engineering#ai-test-generator');
  const tool=page.locator('#ai-test-generator');
  const input=tool.getByLabel('Describe Your Test Scenario');
  const generate=tool.getByRole('button',{name:'Generate Test Code'});
  await input.fill(first);
  await generate.click();
  await expect(tool.locator('pre').first()).toHaveText('firstResult();');
  await input.fill(second);
  await tool.getByLabel('Automation Framework').selectOption('pytest');
  await expect(tool.getByRole('status').filter({hasText:'previous scenario'})).toBeVisible();
  await tool.getByRole('button',{name:'Improve Generated Tests'}).click();
  await expect.poll(()=>improvePayload.requirements).toBe(first);
  expect(improvePayload.framework).toBe('playwright');
  nextCode='';
  await generate.click();
  await expect(tool.getByRole('alert')).toHaveText('Generation unavailable.');
  await expect(tool.locator('pre').first()).toHaveText('firstResult();');
  nextCode='secondResult();';
  await generate.click();
  await expect(tool.locator('pre').first()).toHaveText('secondResult();');
  await expect(tool.getByText('firstImprovement();',{exact:true})).toHaveCount(0);
});

test('CI analysis preserves completed evidence on retry and clears a pending request',async({page})=>{
  let response: 'success'|'empty'|'pending'='success';
  let release: (()=>void)|undefined;
  await page.route('**/api/ci-status', route=>route.fulfill({json:{live:true,runs:[]}}));
  await page.route('**/api/analyze-failure',async route=>{
    if(response==='pending') await new Promise<void>(resolve=>{release=resolve;});
    await route.fulfill({json:{answer:response==='empty'?'':'Synthetic failure explanation.'}}).catch(()=>undefined);
  });
  await page.goto('/engineering#qa-dashboard');
  const tool=page.locator('#ai-failure-analyzer');
  await tool.getByLabel('Failure Log').fill('Synthetic fixture: expected 4 but received 5.');
  const analyze=tool.getByRole('button',{name:'Analyze Failure'});
  await analyze.click();
  await expect(tool.getByText('Synthetic failure explanation.',{exact:true})).toBeVisible();
  response='empty';
  await analyze.click();
  await expect(tool.getByRole('alert')).toContainText('No analysis was returned');
  await expect(tool.getByText('Synthetic failure explanation.',{exact:true})).toBeVisible();
  await tool.getByLabel('Failure Log').fill('A separate synthetic fixture did not load.');
  await expect(tool.getByText(/analysis is for the previous input/)).toBeVisible();
  response='pending';
  await analyze.click();
  await expect.poll(()=>!!release).toBe(true);
  await tool.getByRole('button',{name:'Clear',exact:true}).click();
  release?.();
  await expect(tool.getByLabel('Failure Log')).toHaveValue('');
  await expect(tool.getByRole('heading',{name:'AI Failure Analysis'})).toHaveCount(0);
});

test('both test comparison panels copy and download their own code',async({page})=>{
  await page.addInitScript(()=>{
    let denied=true;
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async(value:string)=>{
      if(denied){denied=false;throw new Error('Clipboard denied');}
      document.documentElement.dataset.copied=value;
    }}});
  });
  await page.route('**/api/generate-test',route=>route.fulfill({json:{code:'original();'}}));
  await page.route('**/api/improve-test',route=>route.fulfill({json:{code:'revised();'}}));
  await page.goto('/engineering#ai-test-generator');
  const tool=page.locator('#ai-test-generator');
  await tool.getByLabel('Describe Your Test Scenario').fill('Verify that a student can open a saved lesson.');
  await tool.getByRole('button',{name:'Generate Test Code'}).click();
  await tool.getByRole('button',{name:'Improve Generated Tests'}).click();
  for(const [title,code,file] of [['Original Generated Code','original();','generated.spec.ts'],['AI-Improved Code','revised();','improved_generated.spec.ts']]){
    const panel=tool.getByRole('region',{name:title,exact:true});
    const copy=panel.getByRole('button',{name:'Copy code'});
    if(title==='Original Generated Code'){
      await copy.click();
      await expect(panel.getByRole('status')).toContainText('Clipboard unavailable');
      const manual = panel.getByRole('textbox',{name:'Code for manual copying'});
      await expect(manual).toBeFocused();
      expect(await manual.evaluate((field:HTMLTextAreaElement)=>field.value.slice(field.selectionStart,field.selectionEnd))).toBe(code);
    }
    await copy.click();
    await expect(panel.getByRole('textbox',{name:'Code for manual copying'})).toHaveCount(0);
    await expect(page.locator('html')).toHaveAttribute('data-copied',code);
    const event=page.waitForEvent('download');
    await panel.getByRole('button',{name:'Download File'}).click();
    const download=await event;
    expect(download.suggestedFilename()).toBe(file);
    const stream=await download.createReadStream();
    let contents='';
    for await(const chunk of stream!)contents+=chunk.toString();
    expect(contents).toBe(code);
  }
});

test('role alignment enforces the request limit and keeps previous results on failure',async({page})=>{
  const requests:string[]=[];
  await page.route('**/api/match',route=>{
    requests.push(route.request().postDataJSON().job_description);
    return requests.length===1?route.fulfill({json:{analysis:'Synthetic comparison for the first role.'}}):route.fulfill({status:429,json:{}});
  });
  await page.goto('/engineering#job-matcher');
  const tool=page.locator('#job-matcher'),input=tool.getByLabel('Paste a Job Description'),submit=tool.getByRole('button',{name:'Analyze Job Match'});
  await input.fill('x'.repeat(3001));
  await expect(submit).toBeDisabled();
  await expect(input).toHaveValue('x'.repeat(3001));
  await input.fill('x'.repeat(3000));
  await submit.click();
  await expect(tool.getByText('Synthetic comparison for the first role.')).toBeVisible();
  const revised='A different role focused on software quality.';
  await input.fill(revised);
  await expect(tool.getByRole('status')).toContainText('previous description');
  await submit.click();
  await expect(tool.getByRole('alert')).toContainText('request limit');
  await expect(input).toHaveValue(revised);
  await expect(tool.getByText('Synthetic comparison for the first role.')).toBeVisible();
  expect(requests).toEqual(['x'.repeat(3000),revised]);
});

test('project link reopens and focuses the planner even when its hash is already selected', async ({page})=>{
  await page.goto('/engineering#ai-test-generator');
  const requirements=page.locator('#generator-requirements');
  await requirements.fill('Keep this synthetic draft while revisiting the same project link.');
  await page.getByRole('button',{name:'Close workspace'}).click();
  await page.locator('#project-0').getByRole('link',{name:'Plan tests'}).click();
  await expect(page.getByRole('tabpanel',{name:'AI-assisted test planning'})).toBeFocused();
  await expect(requirements).toHaveValue('Keep this synthetic draft while revisiting the same project link.');
});

test('workflow investigation shares refreshed runs and preserves the selected evidence on failure or cancellation',async({page})=>{
  let fetches=0,lookups=0;
  const run={id:42,name:'Synthetic tests',repository:'playwright-ai-automation',conclusion:'failure',status:'completed',createdAt:'2026-01-01T10:00:00Z',url:'https://example.org/synthetic'};
  await page.route('**/api/ci-status',route=>{
    fetches++;
    return fetches===1?route.fulfill({status:503,json:{error:'Offline'}}):route.fulfill({json:{live:true,runs:[run]}});
  });
  let release!:()=>void;
  const gate=new Promise<void>(resolve=>{release=resolve;});
  await page.route('**/api/github-failure?**',async route=>{
    lookups++;
    if(lookups===2)return route.fulfill({json:{source:'verified'}});
    if(lookups===3)await gate;
    await route.fulfill({json:{source:'VERIFIED GITHUB METADATA',evidence:'Synthetic workflow evidence.'}});
  });
  await page.goto('/engineering#qa-dashboard');
  await expect(page.getByText(/Current workflow status is unavailable/)).toBeVisible();
  await page.getByRole('button',{name:/Refresh CI Data/}).click();
  const select=page.getByLabel('Failed GitHub workflow');
  await select.selectOption('playwright-ai-automation:42');
  const load=page.getByRole('button',{name:'Load GitHub Failure'});
  await load.click();
  await expect(page.getByText(/VERIFIED GITHUB METADATA · playwright-ai-automation · Run 42/)).toBeVisible();
  await load.click();
  await expect(page.getByRole('alert').filter({hasText:'incomplete evidence'})).toBeVisible();
  await expect(page.getByText('Synthetic workflow evidence.',{exact:true})).toBeVisible();
  await load.click();
  try {
    await expect.poll(()=>lookups).toBe(3);
    await page.getByRole('button',{name:'Load Demo Failure'}).click();
  } finally {release();}
  await expect(page.getByText('SIMULATED DEMO',{exact:true})).toBeVisible();
  await expect(page.getByText('Synthetic workflow evidence.',{exact:true})).toHaveCount(0);
  await page.getByRole('button',{name:'Analyze with AI'}).click();
  await expect(page.locator('#failure-log')).toBeFocused();
  await expect(page.locator('#failure-log')).toHaveValue(/^SIMULATED DEMO\n/);
  expect(fetches).toBe(2);
});

test('long workflow evidence keeps attribution and final error in the analyzer',async({page})=>{
  await page.route('**/api/ci-status',route=>route.fulfill({json:{live:true,runs:[]}}));
  await page.route('**/api/github-failure?**',route=>route.fulfill({json:{
    source:'REAL GITHUB ACTIONS LOGS',evidence:'Start of synthetic run\n'+'x'.repeat(3200)+'\nFinal timeout in synthetic test.'
  }}));
  await page.goto('/engineering#qa-dashboard');
  await page.getByRole('button',{name:'Investigate Real Historical Failure'}).click();
  await page.getByRole('button',{name:'Analyze with AI'}).click();
  const text=await page.locator('#failure-log').inputValue();
  expect(text).toHaveLength(3000);
  expect(text).toMatch(/^REAL GITHUB ACTIONS LOGS · ai-healthcare-quality-platform · Run 38679023819/);
  expect(text).toContain('[Middle omitted');
  expect(text).toMatch(/Final timeout in synthetic test\.$/);
});

test('pending attachment stays in its chat while another chat can attach and send',async({page})=>{
  await page.addInitScript(()=>{
    const read=File.prototype.text;
    File.prototype.text=async function(){
      if(this.name==='first.txt') await new Promise<void>(resolve=>window.addEventListener('finish-first-file',()=>resolve(),{once:true}));
      return read.call(this);
    };
  });
  const sent:string[][]=[];
  await page.route('**/api/chat',route=>{
    sent.push(route.request().postDataJSON().attachments.map((f:{name:string})=>f.name));
    return route.fulfill({contentType:'text/event-stream',body:'data: {"response":"Synthetic reply."}\n\ndata: [DONE]\n\n'});
  });
  await page.goto('/chat');
  const files=page.locator('input[type=file][accept^=".pdf"]');
  await page.getByRole('combobox',{name:'AI assistant mode'}).selectOption('testing');
  await page.getByLabel('Add context',{exact:true}).click();
  await page.getByText('Analyze a CI log',{exact:true}).click();
  await page.getByLabel('Redacted CI log').fill('Synthetic CI note');
  await files.setInputFiles({name:'first.txt',mimeType:'text/plain',buffer:Buffer.from('Synthetic first file')});
  await expect(page.getByRole('button',{name:'Analyze log'})).toBeDisabled();
  const newChat=page.getByRole('button',{name:'+ New chat',exact:true});
  if(!await newChat.isVisible()) await page.getByRole('button',{name:'Show sidebar'}).click();
  await newChat.click();
  await files.setInputFiles({name:'second.txt',mimeType:'text/plain',buffer:Buffer.from('Synthetic second file')});
  await expect(page.getByRole('button',{name:'Remove second.txt'})).toBeVisible();
  await page.getByLabel('Your message').fill('Discuss the second file.');
  await page.getByRole('button',{name:'Send message'}).click();
  await expect(page.getByRole('log')).toContainText('Synthetic reply.');
  expect(sent).toEqual([['second.txt']]);
  await page.evaluate(()=>window.dispatchEvent(new Event('finish-first-file')));
  await expect(page.getByRole('button',{name:'Remove first.txt'})).toHaveCount(0);
  if(!await newChat.isVisible()) await page.getByRole('button',{name:'Show sidebar'}).click();
  await page.getByRole('button',{name:'New conversation',exact:true}).click();
  await expect(page.getByRole('button',{name:'Remove first.txt'})).toBeVisible();
  await expect(page.getByRole('button',{name:'Remove second.txt'})).toHaveCount(0);
});

test('starting a chat from an empty search reveals the new conversation and focuses its composer', async ({page}) => {
  await page.goto('/chat');
  await expect(page.getByRole('textbox',{name:'Your message'})).toBeEnabled();
  const search = page.getByRole('searchbox',{name:'Search conversations'});
  const toggle = page.getByRole('button',{name:'Show sidebar'});
  if (!await search.isVisible()) await toggle.click();
  await search.fill('a nonexistent conversation title');
  await expect(page.getByText('No matching chats.')).toBeVisible();
  await page.getByRole('button',{name:'+ New chat',exact:true}).click();
  const composer = page.getByRole('textbox',{name:'Your message'});
  await expect(composer).toBeFocused();
  await composer.fill('Fresh draft after searching');
  if (!await search.isVisible()) await toggle.click();
  await expect(search).toHaveValue('');
  await expect(page.getByRole('button',{name:'Fresh draft after searching'})).toHaveAttribute('aria-current','true');
});

test('deleting a filtered conversation keeps the next matching chat selected and reachable', async ({page})=>{
  const key='erdal-ai-conversations-v31';
  await page.goto('/chat');
  await page.evaluate(key=>localStorage.setItem(key,JSON.stringify(['Unrelated','Review one','Review two'].map((title,i)=>({
    id:'sample-'+i,title,mode:'general',messages:[],updatedAt:10-i,draft:title+' draft'
  })))),key);
  await page.reload();
  const composer=page.getByLabel('Your message');
  await expect(composer).toBeEnabled();
  const search=page.getByRole('searchbox',{name:'Search conversations'});
  const toggle=page.getByRole('button',{name:'Show sidebar'});
  if(!await search.isVisible()) await toggle.click();
  await search.fill('Review');
  await page.getByRole('button',{name:'Review one',exact:true}).click();
  if(!await search.isVisible()) await toggle.click();
  await page.getByRole('button',{name:'Delete',exact:true}).first().click();
  const neighbor=page.getByRole('button',{name:'Review two',exact:true});
  await expect(neighbor).toBeFocused();
  await expect(neighbor).toHaveAttribute('aria-current','true');
  await expect(composer).toHaveValue('Review two draft');
  await page.getByRole('button',{name:'Delete',exact:true}).click();
  await expect(search).toBeFocused();
  await expect(page.getByText('No matching chats.')).toBeVisible();
  await expect(composer).toHaveValue('Unrelated draft');
});
