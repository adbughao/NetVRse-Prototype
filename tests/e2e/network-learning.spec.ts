import { test, expect } from '@playwright/test';
test('SIGNAL journey explains a blocked live topology and supports manual stages', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/');
  await page.getByRole('button', { name: 'Freeplay sandbox' }).click();
  await page.getByRole('button', { name: 'Tool Tablet', exact: true }).click();
  await page
    .getByRole('region', { name: 'Tool Tablet', exact: true })
    .getByRole('button', { name: /Network Journey Inspect/ })
    .click();
  const w = page.getByRole('region', { name: 'SIGNAL Network Journey', exact: true });
  await expect(w).toBeVisible();
  await expect(w.getByRole('status')).toContainText('Request and reply verified');
  await w.getByLabel('Destination IP').fill('192.168.1.250');
  await expect(w.getByRole('status')).toContainText('Blocked');
  await w.getByLabel('Destination IP').fill('192.168.1.20');
  await w.getByRole('button', { name: 'Next Stage', exact: true }).click();
  await expect(w).toContainText('Add the IP information');
  await w.getByRole('button', { name: 'Show Technical View', exact: true }).click();
  await expect(w).toContainText('no TCP/UDP ports');
  await w.getByRole('button', { name: 'Previous Stage', exact: true }).click();
  await expect(w).toContainText('Create an echo request');
  await w.getByRole('button', { name: 'Reset', exact: true }).click();
});
