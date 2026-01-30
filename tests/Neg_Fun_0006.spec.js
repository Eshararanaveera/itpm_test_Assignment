import { test } from '@playwright/test';

test('Neg_Fun_0006 - Unknown abbreviation', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');

  const textareas = page.locator('textarea');
  await textareas.nth(0).fill('ttyl machan');

  await page.waitForTimeout(2000);

  await page.screenshot({
    path: 'screenshots/IT23406308_Neg_Fun_0006.png'
  });
});
