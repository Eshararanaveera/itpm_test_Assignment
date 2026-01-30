import { test } from '@playwright/test';

test('Neg_Fun_0003 - Text speak "du"', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');

  const textareas = page.locator('textarea');
  await textareas.nth(0).fill('meeka karala dapan meeka k');

  await page.waitForTimeout(2000);

  await page.screenshot({
    path: 'screenshots/IT23406308_Neg_Fun_0003.png'
  });
});
