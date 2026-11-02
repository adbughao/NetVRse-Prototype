import { test, expect } from '@playwright/test';
test('L10 direct answer exposes real route commands without completing the task', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/');
  await page.getByRole('button', { name: 'Professor view' }).click();
  await page.getByLabel('Chapter', { exact: true }).selectOption('L10');
  await page.getByRole('button', { name: 'Load authored fault scenario', exact: true }).click();
  const work = page.getByRole('region', { name: 'Work Order Board', exact: true });
  await work.getByLabel('Help with').selectOption('paths');
  await work.getByRole('button', { name: /Direct hint/ }).click();
  await expect(work).toContainText('SIGNAL — DIRECT ANSWER');
  await expect(work).toContainText('ip route');
  await expect(work).toContainText('configure terminal');
  await expect(work).toContainText('apply them yourself');
  await expect(
    page.getByRole('heading', { name: 'PROFESSOR DEMONSTRATION COMPLETE', exact: true }),
  ).toHaveCount(0);
});
