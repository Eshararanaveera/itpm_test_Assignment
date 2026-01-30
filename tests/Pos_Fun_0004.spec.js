import { test } from '@playwright/test';

test('Pos_Fun_0004 - Compound: Going home', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');

  const textareas = page.locator('textarea');
  await textareas.nth(0).fill('mama gedara yanna hadhanava.namuth heta vivaha uthsavayak.');

  await page.waitForTimeout(2000);

  await page.screenshot({
    path: 'screenshots/IT23406308_Pos_Fun_0004.png'
  });
});
