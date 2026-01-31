import { test, expect } from '@playwright/test';

// Test suite for Swift Translator UI testing
// These tests validate the user interface components and functionality
test.describe('Singlish to English Translator - UI Tests', () => {
  // Setup: Navigate to the translator website before each test
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    // Wait for network activity to complete to ensure page is fully loaded
    await page.waitForLoadState('networkidle');
  });

  // Test Case 001: Real-time translation updates as user types
  test('Pos_UI_0001 - Real time translation while typing', async ({ page }) => {
    try {
      const textareas = page.locator('textarea');
      const inputField = textareas.nth(0);
      const outputField = textareas.nth(1);

      // Verify fields exist
      await expect(inputField).toBeVisible();
      await expect(outputField).toBeVisible();

      // Clear any existing content
      const clearBtn = page.locator('button:has-text("Clear")');
      if (await clearBtn.isVisible()) {
        await clearBtn.click();
        await page.waitForTimeout(500);
      }

      // Type test input
      const testInput = 'pasal yanavaa sahodaraya';
      await inputField.fill(testInput);
      await page.waitForTimeout(2500);

      // Verify output has been populated with translation
      const outputValue = await outputField.inputValue();
      expect(outputValue.length).toBeGreaterThan(0);

      // Capture screenshot showing real-time translation result
      await page.screenshot({ path: 'screenshots/IT23406308_Pos_UI_0001_realtime.png' });
    } catch (error) {
      console.error('Test failed:', error);
      await page.screenshot({ path: 'screenshots/IT23406308_Pos_UI_0001_error.png' });
      throw error;
    }
  });

  

});

