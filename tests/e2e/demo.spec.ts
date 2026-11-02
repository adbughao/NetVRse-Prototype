import { test, expect } from '@playwright/test';
test.setTimeout(120000);
test('manual CLI steps, reversible commands, inspect checkpoints and automatic tool cleanup', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/');
  page.setDefaultTimeout(15000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.getByRole('button', { name: 'Professor view' }).click();
  await page.getByLabel('Chapter', { exact: true }).selectOption('L01');
  await page.getByRole('button', { name: 'Enter chapter' }).click();
  const controls = page.getByRole('complementary', { name: 'Professor demonstration controls' });
  await controls.getByRole('button', { name: 'Solve It For Me', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Story dialogue', exact: true })).toHaveCount(0);
  await expect(controls).toContainText('No actions have been executed.');
  await expect(controls.getByRole('button', { name: 'Previous Step', exact: true })).toBeDisabled();
  // Advance only through visible controls. The command's three distinct actions remain inspectable.
  for (let i = 0; i < 35; i++) {
    await controls.getByRole('button', { name: 'Next Step', exact: true }).click();
    if ((await controls.locator('h3').innerText()).includes('Execute SW-01: enable')) break;
  }
  await expect(controls.locator('h3')).toHaveText('Execute SW-01: enable');
  const terminal = page.getByRole('region', { name: 'SW-01 · CLI / PC Console', exact: true });
  const generator = page.getByRole('region', { name: 'SW-01 · Command Generator', exact: true });
  await expect(terminal).toBeVisible();
  await expect(generator).toHaveCount(0);
  await expect(terminal).toContainText('SW-01#');
  await controls.getByRole('button', { name: 'Previous Step', exact: true }).click();
  await expect(terminal).toContainText('SW-01>');
  await controls.getByRole('button', { name: 'Next Step', exact: true }).click();
  await expect(terminal).toContainText('SW-01#');
  await controls.getByRole('button', { name: 'Play All', exact: true }).click();
  await controls.getByRole('button', { name: 'Stop & Inspect', exact: true }).click();
  const stopped = await controls.getByRole('status').innerText();
  await expect(controls.getByRole('status')).toHaveText(stopped, { timeout: 3000 });
  await expect(controls).toContainText('Free inspection mode');
  // A manual IOS mode change must be preserved until explicitly restored.
  await page.getByRole('button', { name: 'Focus generator · SW-01', exact: true }).click();
  await generator.getByRole('button', { name: 'terminal', exact: true }).click();
  for (const command of ['end', 'configure terminal', 'hostname INSPECTION-EDIT']) {
    await generator.getByLabel('Console command').fill(command);
    await generator.getByRole('button', { name: 'Execute', exact: true }).click();
  }
  await controls.getByRole('button', { name: 'Resume Demonstration', exact: true }).click();
  await expect(
    controls.getByRole('button', { name: 'Restore Demonstration Checkpoint', exact: true }),
  ).toBeVisible();
  await controls.getByRole('button', { name: 'Restore Demonstration Checkpoint', exact: true }).click();
  await expect(controls).toContainText('checkpoint restored');
  await controls.getByRole('button', { name: 'Next Step', exact: true }).click();
  await page.screenshot({ path: 'docs/professor-manual-demo.png' });
  expect(errors).toEqual([]);
});
