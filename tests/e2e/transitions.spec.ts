import { test, expect } from '@playwright/test';
test('world transitions preserve DOM ownership', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.stack || e.message));
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/');
  await page.waitForTimeout(2500);
  await page.getByRole('button', { name: 'Begin your story' }).click();
  await expect(page.getByLabel('Story dialogue')).toBeVisible();
  await page.waitForTimeout(1000);
  expect(errors).toEqual([]);
});
