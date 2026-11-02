import { test, expect } from '@playwright/test';
test.setTimeout(120000);
test('Professor chapter entry teaches, hints target one objective, and travel preserves the picker', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/');
  page.setDefaultTimeout(15000);
  await page.getByRole('button', { name: 'Professor view' }).click();
  const picker = page.getByRole('region', { name: 'Guided Professor View', exact: true });
  await picker.getByLabel('Chapter', { exact: true }).selectOption('L01');
  await picker.getByRole('button', { name: 'Enter chapter →', exact: true }).click();
  const teaching = page.getByRole('region', { name: 'SIGNAL guided teaching dialogue', exact: true });
  await expect(teaching).toContainText('WATCH ME, THEN TRY IT');
  await expect(picker).toBeAttached();
  await page.getByRole('button', { name: 'Tool Tablet', exact: true }).click();
  await page
    .getByRole('region', { name: 'Tool Tablet', exact: true })
    .getByRole('button', { name: /Work orders/ })
    .click();
  const work = page.getByRole('region', { name: 'Work Order Board', exact: true });
  await work.getByLabel('Help with').selectOption('config');
  for (const tier of ['Light', 'Medium', 'Direct']) {
    await work.getByRole('button', { name: new RegExp(`^${tier} hint`) }).click();
    const answer = work.locator('.response').last();
    await expect(answer).toContainText('SW-01');
    await expect(answer).toContainText('Terminal');
    await expect(answer).not.toContainText('PC-01');
    if (tier === 'Direct') {
      await expect(answer).toContainText('hostname SW-LAB');
      await expect(answer).toContainText('enable secret demo-protected');
    }
  }
  await page.getByRole('button', { name: 'Cables', exact: true }).click();
  await page.getByRole('button', { name: 'Focus Guided Professor View', exact: true }).click();
  await picker.getByLabel('Chapter', { exact: true }).selectOption('L02');
  await picker.getByRole('button', { name: 'Enter chapter →', exact: true }).click();
  await expect(work).toHaveCount(0);
  await expect(page.getByRole('region', { name: 'Equipment Inventory', exact: true })).toHaveCount(0);
  await expect(picker).toBeAttached();
  await expect(teaching).toContainText('Binary', { ignoreCase: true, timeout: 20000 });
  expect(await page.evaluate(() => localStorage.getItem('netvrse-new-save-student'))).toBeNull();
});
test('practice Light, Medium and Direct hints identify the actual current cable control', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/?teaching-preview=L01&practice=1');
  const teaching = page.getByRole('region', { name: 'SIGNAL guided teaching dialogue', exact: true });
  await teaching.getByRole('button', { name: 'Next instruction →', exact: true }).click();
  await teaching.getByRole('button', { name: 'Open work order / help', exact: true }).click();
  const work = page.getByRole('region', { name: 'Work Order Board', exact: true });
  await expect(work.getByLabel('Help with')).toContainText('Current teaching step');
  for (const tier of ['Light', 'Medium', 'Direct']) {
    await work.getByRole('button', { name: new RegExp(`^${tier} hint`) }).click();
    await expect(work.locator('.response').last()).toContainText('Click Cables');
  }
  await expect(teaching.getByRole('button', { name: 'Next instruction →', exact: true })).toBeDisabled();
});
