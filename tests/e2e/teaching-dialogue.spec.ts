import { test, expect } from '@playwright/test';
import { watchTeachingDemonstration } from './teaching-demo-helper';
test.setTimeout(240000);
test('the fresh L01 practice preview exposes the new version and the cable-opening gate', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/?teaching-preview=L01&practice=1');
  const d = page.getByRole('region', { name: 'SIGNAL guided teaching dialogue', exact: true });
  await expect(d).toContainText('L01 hands-on lab v2');
  await expect(d).toContainText('We will build my local delivery route together');
  await d.getByRole('button', { name: 'Next instruction →', exact: true }).click();
  await expect(d).toContainText('Click Cables in the bottom toolbar');
  await expect(d.getByRole('button', { name: 'Next instruction →', exact: true })).toBeDisabled();
  expect(await page.evaluate(() => localStorage.getItem('netvrse-new-save-student'))).toBeNull();
});
test('L01 practice requires opening inventory and taking a fresh cable before DIY', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/');
  await page.getByRole('button', { name: 'Professor view' }).click();
  await page.getByLabel('Chapter', { exact: true }).selectOption('L01');
  await page.getByRole('button', { name: 'Preview guided teaching dialogue', exact: true }).click();
  await watchTeachingDemonstration(page);
  const dialogue = page.getByRole('region', { name: 'SIGNAL guided teaching dialogue', exact: true });
  const next = dialogue.getByRole('button', { name: 'Next instruction →', exact: true });
  await expect(dialogue).toContainText('L01 hands-on lab v2');
  await next.click();
  await expect(next).toBeDisabled();
  await page.getByRole('button', { name: 'Cables', exact: true }).click();
  await expect(next).toBeEnabled();
  await page.getByRole('button', { name: 'Focus guided dialogue', exact: true }).click();
  await next.click();
  await next.click();
  await expect(dialogue).toContainText('Selecting a cable type does not pick up a cable');
  await expect(next).toBeDisabled();
  await page.getByRole('button', { name: 'Cables', exact: true }).click();
  await page
    .getByRole('region', { name: 'Equipment Inventory', exact: true })
    .getByRole('button', { name: 'Take selected cable', exact: true })
    .click();
  await expect(next).toBeEnabled();
  await page.getByRole('button', { name: 'Focus guided dialogue', exact: true }).click();
  await dialogue.getByRole('button', { name: 'Open work order / help', exact: true }).click();
  await expect(
    page
      .getByRole('region', { name: 'Work Order Board', exact: true })
      .getByRole('button', { name: 'Begin Do It Yourself Mission', exact: true }),
  ).toBeDisabled();
});
