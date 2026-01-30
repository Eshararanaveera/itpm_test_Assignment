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

 

  // Test Case 003: Real-time update - User status when away
  test('UI_003 - Real-time user status update when away', async ({ page }) => {
    // Open two browser contexts to simulate two users
    const browser = page.context().browser();
    const context2 = await browser.newContext();
    const page2 = await context2.newPage();

    // User 1: Navigate to translator
    await page.goto('https://www.swifttranslator.com/');
    await page.waitForLoadState('networkidle');
    
    // User 2: Also navigate to translator
    await page2.goto('https://www.swifttranslator.com/');
    await page2.waitForLoadState('networkidle');

    // Check initial status - User 1 is active
    let statusUser1 = await page.locator('[class*="status"], [data-testid*="status"]').first().textContent();
    expect(statusUser1).toBeTruthy();

    // Simulate User 1 going away - no activity for 5 seconds
    await page.waitForTimeout(5000);

    // User 2 should see User 1's status updated to "away" in real-time
    const awayStatus = page2.locator('text=away, text=Away, text=inactive, text=Inactive').first();
    await expect(awayStatus).toBeVisible({ timeout: 10000 });

    // Take screenshot showing away status
    await page2.screenshot({ path: 'screenshots/IT23406308_UI_003_away_status.png' });

    // User 1 becomes active again by typing
    const textareas = page.locator('textarea');
    await textareas.nth(0).fill('suba udhasanak saman');
    
    // Wait for status update to propagate
    await page.waitForTimeout(2000);

    // User 2 should see status changed back to online/active
    const activeStatus = page2.locator('text=Online, text=Active, text=online, text=active').first();
    
    // Take screenshot showing active status after user types
    await page2.screenshot({ path: 'screenshots/IT23406308_UI_003_active_status.png' });

    // Cleanup
    await context2.close();
  });

});

