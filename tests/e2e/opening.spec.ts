import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/');
});
test('seated opening hides tools, sleeps and wakes in the empty night lab', async ({ page }) => {
  await page.getByRole('button', { name: 'Begin your story' }).click();
  await expect(page.getByText('Listen to the lesson. You are seated')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Cables', exact: true })).toHaveCount(0);
  for (let i = 0; i < 3; i++)
    await page.getByLabel('Story dialogue').getByRole('button', { name: /Next/ }).click();
  await expect(page.getByLabel('Story dialogue')).toContainText('Just five minutes');
  await expect(page.getByLabel('Story dialogue')).toContainText('Where did everyone go', { timeout: 16000 });
  await page.getByRole('button', { name: 'Right index trigger', exact: true }).click();
  await page.screenshot({ path: 'docs/opening-night.png' });
});
test('SIGNAL uses a separate named window and registry entries are interactive', async ({ page }) => {
  await page.getByRole('button', { name: 'Professor view' }).click();
  await page.getByRole('combobox').nth(1).selectOption('P2-S006');
  await page.getByRole('button', { name: 'Play scene', exact: true }).click();
  await page.getByLabel('Player name').fill('Alex');
  await page.getByRole('button', { name: 'Confirm name' }).click();
  await expect(page.getByLabel('SIGNAL dialogue', { exact: true })).toContainText('Welcome, Alex');
  await expect(page.getByLabel('SIGNAL dialogue', { exact: true }).getByRole('img')).toHaveCount(0);
  await page.getByRole('button', { name: 'SIGNAL orb' }).click();
  await page.getByRole('button', { name: 'Close SIGNAL dialogue' }).click();
  await page.getByRole('button', { name: 'Tool Tablet', exact: true }).click();
  await page.getByRole('button', { name: /Registry Meet/ }).click();
  await page.getByRole('button', { name: /Mira/ }).click();
  await expect(page.getByText('My equipment and information')).toBeVisible();
});
