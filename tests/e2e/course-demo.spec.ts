import { expect, test } from '@playwright/test';

test('home menu opens the stitched professor course demo with captions and controls', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/');
  await page.getByRole('button', { name: /Watch full professor course demo/ }).click();
  const demo = page.getByRole('complementary', { name: 'Full course professor demonstration' });
  await expect(demo).toContainText('PROFESSOR FULL-COURSE DEMO');
  await expect(demo).toContainText('CAPTION');
  await expect(demo).toContainText('OBJECTIVE');
  await expect(demo).toContainText('Meta Quest 2 and keyboard controls used');
  await expect(demo.getByRole('button', { name: '▶ Play All' })).toBeVisible();
  await expect(demo.getByRole('button', { name: /Next Step/ })).toBeVisible();
});
