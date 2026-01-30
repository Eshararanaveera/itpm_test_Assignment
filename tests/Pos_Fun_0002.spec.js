import { test } from '@playwright/test';

test('Pos_Fun_0002 - Request for assistance', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');

  const textareas = page.locator('textarea');
  await textareas.nth(0).fill('karuNaakaralaa mata adha meeting ekata Zoom link eka evanna puLuvandha? before 2pm?)');

  await page.waitForTimeout(2000);

  await page.screenshot({
    path: 'screenshots/IT23406308_Pos_Fun_0002.png'
  });
});
