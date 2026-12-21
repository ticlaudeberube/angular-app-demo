import { test, expect } from '@playwright/test';

test('app should load with correct title', async ({ page }) => {
  // Navigate to the app (baseURL is set to http://localhost:4200)
  await page.goto('/');

  // Verify the app loaded
  await expect(page).toHaveTitle(/AngularAppDemo/);
});

test('app should have main content', async ({ page }) => {
  await page.goto('/');

  // Check if the app container is visible
  const appElement = page.locator('app-root');
  await expect(appElement).toBeVisible();
});
