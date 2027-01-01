import {test,expect,type Page} from '@playwright/test';
const root='/study/art';
async function openStudy(page:Page,id:string){
 await page.goto(root+'/painting/'+id);
 // Wait for reading storage to be ready before simulating the first scroll.
 await expect(page.getByRole('button',{name:'Mark essay as read',exact:true})).toBeEnabled();
}
async function reach(page:Page,selector:string){
 const target=page.locator(selector);
 await target.evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));
 await expect(target).toBeInViewport();
}
test('a briefly crossed section never replaces the reading place after leaving it',async({page})=>{
 await openStudy(page,'leonardo-01');
 const position=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('dai-art-personal-v1')??'{}').reading?.['leonardo-01']?.section);
 await reach(page,'#essay-section-2');
 await expect.poll(position).toBe('essay-section-2');
 await reach(page,'#essay-section-3');
 // Cross the passage briefly, then remain away beyond the 1.4s save delay.
 await page.waitForTimeout(200);
 await reach(page,'.art-detail-layout');
 await expect(page.locator('#essay-section-3')).not.toBeInViewport();
 await page.waitForTimeout(1700);
 expect(await position()).toBe('essay-section-2');
});
test('research topics open individually and direct source links still reveal their topic',async({page})=>{
 await page.goto(root+'/painting/vermeer-01#research');await page.locator('#study-making>summary').click();await expect(page.locator('#study-making')).toHaveAttribute('open','');await page.locator('#study-history>summary').click();await expect(page.locator('#study-making')).not.toHaveAttribute('open','');await expect(page.locator('#study-history')).toHaveAttribute('open','');await page.goto(root+'/painting/leonardo-01#research-materials');await expect(page.locator('#research-materials')).toBeVisible();
});
test('look again returns to the section actually reached without an existing hash',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await openStudy(page,'vermeer-01');
 await reach(page,'#essay-section-3');
 await expect(page.locator('#essay-section-3 > h3')).toBeInViewport();
 expect(new URL(page.url()).hash).toBe('');
 await page.getByRole('button',{name:'Look again at the whole painting',exact:true}).click();
 const back=page.getByRole('link',{name:'Return to your essay passage →'});
 await expect(back).toHaveAttribute('href','#essay-section-3');
 await back.click();
 await expect(page).toHaveURL(/#essay-section-3$/);
 await expect(page.locator('#essay-section-3')).toBeInViewport();
});
test('an empty observation journal does not create an empty writing dashboard',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('dai-art-personal-v1',JSON.stringify({version:1,notes:{},collections:[],recent:[],next:null,textSize:1,focus:false,notices:true,observations:{'vermeer-01':{before:'',after:'',details:[]}}})));
 await page.goto(root+'/my-art');await expect(page.getByRole('heading',{name:'Begin with one painting.'})).toBeVisible();await expect(page.getByText('Writing, collections & visit records',{exact:true})).toHaveCount(0);
});
