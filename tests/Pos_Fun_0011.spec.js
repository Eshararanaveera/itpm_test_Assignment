import { test } from '@playwright/test';

test('Pos_Fun_0011 - Common expression: I', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');

  const textareas = page.locator('textarea');
  await textareas.nth(0).fill('mata badagini');

  await page.waitForTimeout(2000);

  await page.screenshot({
    path: 'screenshots/IT23406308_Pos_Fun_0011.png'
  });
});
