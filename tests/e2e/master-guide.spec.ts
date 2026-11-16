import { expect, test } from '@playwright/test';

test('Professor Master Guide exposes complete authored flow, dialogue and direct answer by level tab', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/');
  await page.getByRole('button', { name: 'Freeplay sandbox' }).click();
  await page.getByRole('button', { name: 'Tool Tablet', exact: true }).click();
  await page.getByRole('button', { name: /Professor Master Guide/ }).click();
  const guide = page.getByRole('region', { name: 'Professor Master Level Guide', exact: true });
  await expect(guide).toContainText('Complete level script & master key');
  await guide.getByRole('tab', { name: 'L01', exact: true }).click();
  await guide.getByRole('tab', { name: /Guided script/ }).click();
  await expect(guide).toContainText('CHARACTER / SIGNAL SAYS');
  await expect(guide).toContainText('Cable Inventory');
  await guide.getByRole('tab', { name: /DIY master key/ }).click();
  await expect(guide).toContainText('hostname SW-LAB');
  await guide.getByRole('tab', { name: 'L12', exact: true }).click();
  await expect(guide).toContainText('Several faults may exist together');
});
