import{test,expect}from'@playwright/test';import AxeBuilder from'@axe-core/playwright';import{mkdirSync}from'node:fs';
test.beforeAll(()=>mkdirSync('artifacts/dai-next-distinct',{recursive:true}));
async function speechStub(page:import('@playwright/test').Page){await page.addInitScript(()=>{const utterances:{onend?:()=>void;onerror?:(event:{error:string})=>void}[]=[];Object.defineProperty(window,'speechSynthesis',{value:{speak:(u:typeof utterances[number])=>utterances.push(u),cancel:()=>utterances.at(-1)?.onerror?.({error:'canceled'}),pause:()=>{},resume:()=>{}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class{constructor(public text:string){}}});window.addEventListener('test-stale-speech',()=>{utterances[0]?.onend?.();utterances[0]?.onerror?.({error:'audio-busy'});});});}
async function openAudio(page:import('@playwright/test').Page){await page.goto('/study/art/painting/leonardo-01');await page.locator('#study-looking>summary').click();await page.locator('.art-audio-intro>summary').click();}
test('late callbacks from canceled speech do not replace the current playback state',async({page})=>{
 await speechStub(page);
 await openAudio(page);
 const audio=page.locator('.art-audio-intro');
 const play=audio.getByRole('button',{name:'Play introduction',exact:true});
 await play.click();
 await play.click();
 await page.evaluate(()=>dispatchEvent(new Event('test-stale-speech')));
 await expect(audio.getByRole('status')).toHaveText('Playing · Section 1 of 4');
 await audio.getByRole('button',{name:'Stop',exact:true}).click();
 await expect(audio.getByRole('status')).toHaveText('Stopped · Section 1 of 4');
});
test('collapsing the introduction stops speech and retains the full transcript',async({page,browserName})=>{
 await speechStub(page);
 await openAudio(page);
 const audio=page.locator('.art-audio-intro');
 const transcript=audio.locator('h3 ~ div > p');
 await expect(transcript).toHaveCount(4);
 const original=await transcript.allTextContents();
 await audio.getByRole('button',{name:'Play introduction',exact:true}).click();
 await expect(audio.getByRole('status')).toHaveText('Playing · Section 1 of 4');
 await audio.locator('summary').click();
 await audio.locator('summary').click();
 await expect(audio.getByRole('status')).toHaveText('Stopped · Section 1 of 4');
 await expect(audio.getByRole('button',{name:'Stop',exact:true})).toBeDisabled();
 await expect(audio.getByRole('heading',{name:'Complete transcript',exact:true})).toBeVisible();
 await expect(transcript).toHaveText(original);
 await page.setViewportSize({width:390,height:844});
 await audio.scrollIntoViewIfNeeded();
 await page.screenshot({path:`artifacts/dai-next-distinct/audio-${browserName}.png`});
});
test('museum guide preserves selection order, permits reordering and prints the same stops',async({page,browserName})=>{await page.goto('/study/art/museum-guide');await page.getByRole('button',{name:'Clear selection',exact:true}).click();await page.getByText('Choose works · 0 of 6',{exact:true}).click();const options=page.locator('.art-guide-options input');await options.nth(3).check();await options.nth(0).check();const list=page.getByRole('region',{name:'Your visit order'});const titles=await list.locator('li>strong').allTextContents();await expect(page.locator('.art-guide-print article h2')).toHaveText(titles);await list.getByRole('button',{name:'Move '+titles[0]+' later',exact:true}).click();await expect(page.locator('.art-guide-print article h2')).toHaveText([...titles].reverse());await page.emulateMedia({media:'print'});await expect(list).not.toBeVisible();await expect(page.locator('.art-guide-print article').first()).toContainText('Stop 1 of 2');await expect(page.locator('.art-guide-print')).toContainText('Collection records do not confirm current display.');await expect(page.locator('.art-guide-print')).not.toContainText('Record and current display:');await page.screenshot({path:`artifacts/dai-next-distinct/guide-print-${browserName}.png`});await page.emulateMedia({media:'screen'});await page.getByRole('combobox',{name:'Filter collection'}).selectOption({index:1});await list.getByRole('button',{name:'Remove stop 2 · '+titles[0],exact:true}).click();await expect(page.locator('.art-guide-print article')).toHaveCount(1);await page.setViewportSize({width:390,height:844});await list.scrollIntoViewIfNeeded();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);expect((await new AxeBuilder({page}).include('.art-museum-guide').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()).violations).toEqual([]);await page.screenshot({path:`artifacts/dai-next-distinct/guide-phone-${browserName}.png`});});
test('unsaved bookmark names block dialog close and cancel restores the saved title',async({page,browserName})=>{await page.addInitScript(()=>localStorage.setItem('dai-reading-library-v1',JSON.stringify({version:1,positions:{},notes:[],bookmarks:[{id:'named-place',bookId:'11',section:0,paragraph:'p1',label:'Opening',title:'Saved title',createdAt:1}],preferences:{theme:'night',size:22,width:'comfortable',focus:false}})));await page.goto('/study/reading/11');
 const tools=page.getByRole('button',{name:'Reading tools',exact:true});
 await tools.click();
 await page.getByRole('dialog',{name:'Reading tools',exact:true}).getByRole('button',{name:'Bookmarks (1)',exact:true}).click();
 const dialog=page.getByRole('dialog',{name:'Your bookmarks',exact:true});await dialog.getByText('Name this bookmark',{exact:true}).click();await dialog.getByRole('textbox',{name:'Bookmark name · optional',exact:true}).fill('Unfinished replacement');await dialog.getByRole('button',{name:'Close Your bookmarks',exact:true}).click();await expect(dialog).toBeVisible();await expect(dialog.getByRole('alert')).toHaveText('Save or cancel the bookmark name edit before closing.');await page.setViewportSize({width:390,height:844});await page.screenshot({path:`artifacts/dai-next-distinct/bookmark-${browserName}.png`});await dialog.getByRole('button',{name:'Cancel name edit',exact:true}).click();await expect(dialog.getByRole('textbox',{name:'Bookmark name · optional',exact:true})).toHaveValue('Saved title');await dialog.getByRole('button',{name:'Close Your bookmarks',exact:true}).click();await expect(dialog).not.toBeVisible();expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('dai-reading-library-v1')!).bookmarks[0].title)).toBe('Saved title');});


test('saving a bookmark name clears the unsaved guard and preserves its source coordinates',async({page})=>{await page.addInitScript(()=>localStorage.setItem('dai-reading-library-v1',JSON.stringify({version:1,positions:{},notes:[],bookmarks:[{id:'saved-name',bookId:'11',section:0,paragraph:'p1',label:'Opening',createdAt:1}],preferences:{theme:'night',size:22,width:'comfortable',focus:false}})));await page.goto('/study/reading/11');
 const tools=page.getByRole('button',{name:'Reading tools',exact:true});
 await tools.click();
 await page.getByRole('dialog',{name:'Reading tools',exact:true}).getByRole('button',{name:'Bookmarks (1)',exact:true}).click();
 const dialog=page.getByRole('dialog',{name:'Your bookmarks',exact:true});await dialog.getByText('Name this bookmark',{exact:true}).click();await dialog.getByRole('textbox',{name:'Bookmark name · optional',exact:true}).fill('  A place to revisit  ');await dialog.getByRole('button',{name:'Save bookmark name',exact:true}).click();await expect(dialog.getByRole('button',{name:'Save bookmark name',exact:true})).toBeDisabled();await dialog.getByRole('button',{name:'Close Your bookmarks',exact:true}).click();await expect(dialog).not.toBeVisible();expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('dai-reading-library-v1')!).bookmarks[0])).toEqual({id:'saved-name',bookId:'11',section:0,paragraph:'p1',label:'Opening',title:'A place to revisit',createdAt:1});});
