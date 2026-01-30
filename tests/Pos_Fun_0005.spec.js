import { test } from '@playwright/test';

test('Pos_Fun_0005 - Complex: If rain then', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');

  const textareas = page.locator('textarea');
  await textareas.nth(0).fill('vaesse naththam geyanna puluvan,namuth hulaga thibboth inna veneva .');

  await page.waitForTimeout(2000);

  await page.screenshot({
    path: 'screenshots/IT23406308_Pos_Fun_0005.png'
  });
});
