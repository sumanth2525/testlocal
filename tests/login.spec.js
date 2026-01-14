require('dotenv').config();
const { test, expect } = require('@playwright/test');

test.describe('Localhost login', () => {
  test('should log in with provided credentials', async ({ page }) => {
    const username = process.env.TEST_USERNAME || 'user@example.com';
    const password = process.env.TEST_PASSWORD || 'Password123!';

    // Navigate to the login page using baseURL from config
    await page.goto('/Account/Login');

    // Multiple selector fallbacks (common patterns)
    const usernameSelector = 'input[name="Email"], input[name="email"], input[type="email"], input[name="Username"], input[name="username"], input[id*="user"], input[id*="email"]';
    const passwordSelector = 'input[name="Password"], input[name="password"], input[type="password"], input[id*="pass"]';
    const submitSelector = 'button[type="submit"], input[type="submit"], button:has-text("Log in"), button:has-text("Login"), text="Log in"';

    // Wait for fields to appear and fill them
    await page.waitForSelector(usernameSelector, { timeout: 5000 });
    await page.fill(usernameSelector, username);
    await page.fill(passwordSelector, password);

    // Click submit and wait for navigation or other change
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle', timeout: 15000 }).catch(() => {}),
      page.click(submitSelector)
    ]);

    // Basic assertions: no longer on login page and a logout/profile indicator is visible
    expect(page.url()).not.toContain('/Account/Login');

    const loggedInIndicator = page.locator('text=Logout, text=Sign out, text=Log out, text=My Account, text=Profile');
    await expect(loggedInIndicator.first()).toBeVisible({ timeout: 5000 });
  });
});
