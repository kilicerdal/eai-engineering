import {expect,test} from '@playwright/test';

test.use({viewport:{width:390,height:844},reducedMotion:'reduce'});
test('an annotated console follows the selected observation at both inspection scales',async({page})=>{
  await page.goto('/engineering/settlementlab');
  const launch=page.locator('#console .inspect-open');
  await launch.press('Enter');
  const view=page.getByRole('dialog',{name:'V4.1 · Settlement operations'});
  await expect(view).toBeVisible();
  await expect(view.locator('[data-point="0"]')).toBeInViewport({ratio:.95});
  await view.getByRole('button',{name:'Outbox'}).click();
  await expect(view.getByRole('status')).toContainText('Three events still await delivery');
  await expect(view.locator('[data-point="1"]')).toBeInViewport({ratio:.95});
  await view.getByRole('button',{name:'Fit width'}).click();
  expect(await view.locator('.inspect-view').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  await page.keyboard.press('Escape');
  await expect(launch).toBeFocused();
  await page.locator('#architecture .inspect-open').click();
  const diagram=page.getByRole('dialog',{name:'Settlement architecture'});
  await diagram.getByRole('button',{name:'Oracle'}).click();
  await expect(diagram.locator('[data-point="2"]')).toBeInViewport();
  await expect(diagram.getByRole('status')).toContainText('agreed inputs');
  await diagram.getByRole('button',{name:'Close'}).click();
  await expect(diagram).not.toBeVisible();
});

test('the recorded checkout keeps annotations, the failed assertion and the next project together',async({page})=>{
  await page.goto('/engineering/order-once');
  const report=page.locator('.case-report');
  await report.locator('.inspect-open').click();
  const dialog=page.getByRole('dialog',{name:/J-REPLAY/});
  await dialog.getByRole('button',{name:'Observed'}).click();
  await expect(dialog.getByRole('status')).toContainText('different identity');
  await expect(dialog.locator('[data-point="1"] mark').last()).toHaveText('"sameOrder": false');
  await expect(dialog.locator('[data-point="1"]')).toBeInViewport({ratio:.95});
  await page.keyboard.press('Escape');
  const check=page.locator('.case-check');
  await expect(check.locator('mark:visible')).toContainText('actual.sameOrder');
  await check.locator('summary').click();
  await expect(check.locator('details code').last()).toContainText('record.divergence');
  await expect(page.locator('.project-finding dt')).toHaveText(['Finding','Evidence','Limitation']);
  await expect(page.locator('.project-turn')).toHaveAttribute('href','/engineering/claim-twice');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
