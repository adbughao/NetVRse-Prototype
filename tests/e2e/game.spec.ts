import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/');
});
test('safety acknowledgment gates first entry', async ({ page }) => {
  await page.evaluate(() => localStorage.removeItem('netvrse-new-safety'));
  await page.getByRole('button', { name: 'Begin your story' }).click();
  await expect(page.getByRole('button', { name: 'Enter NetVRse' })).toBeDisabled();
  await page.getByLabel('I have read the comfort guidance.').check();
  await page.getByRole('button', { name: 'Enter NetVRse' }).click();
  await expect(page.getByLabel('Story dialogue')).toBeVisible();
});
test('professor previews both authored endings without student completion', async ({ page }) => {
  await page.getByRole('button', { name: 'Professor view' }).click();
  await page.getByRole('button', { name: 'Preview: Stay', exact: true }).click();
  await expect(page.getByLabel('Story dialogue')).toBeVisible();
  await expect(page.getByLabel('Story dialogue')).toContainText('END-S02');
  await page.getByRole('button', { name: 'Demo controls' }).click();
  await page.getByRole('button', { name: 'Preview: Return home', exact: true }).click();
  await expect(page.getByLabel('Story dialogue')).toContainText('END-S03');
  expect(await page.evaluate(() => localStorage.getItem('netvrse-new-save-student'))).toBeNull();
});
test('menu renders a live world and opens the authored prologue', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await expect(page.getByRole('button', { name: 'Begin your story' })).toBeVisible();
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'docs/preview-menu.png' });
  await page.getByRole('button', { name: 'Begin your story' }).click();
  await expect(page.getByLabel('Story dialogue')).toContainText('A computer network lets devices');
  await page.getByRole('button', { name: 'Next', exact: false }).last().click();
  await expect(page.getByLabel('Story dialogue')).toContainText('A message could find me');
  await page.getByRole('button', { name: 'Previous' }).click();
  await expect(page.getByLabel('Story dialogue')).toContainText('A computer network lets devices');
  await page.getByRole('button', { name: 'Minimize dialogue' }).click();
  await page.getByRole('button', { name: 'Restore conversation' }).click();
  await expect(page.getByLabel('Story dialogue')).toContainText('A computer network lets devices');
  await page.screenshot({ path: 'docs/preview-game.png' });
  expect(errors).toEqual([]);
});
test('professor can connect and disconnect a real cable, configure IOS and save', async ({ page }) => {
  await page.getByRole('button', { name: 'Professor view' }).click();
  await page.getByLabel('Chapter', { exact: true }).selectOption('L01');
  await page.getByRole('button', { name: 'Enter chapter' }).click();
  await page
    .getByRole('region', { name: 'Guided Professor View', exact: true })
    .getByRole('button', { name: 'Close panel', exact: true })
    .click();
  await page.getByRole('button', { name: 'Minimize dialogue' }).click();
  await page.getByRole('button', { name: 'Cables', exact: true }).click();
  await page.getByRole('button', { name: 'Take selected cable', exact: true }).click();
  await page.getByRole('button', { name: 'Close panel' }).click();
  await page.getByRole('button', { name: 'PC-01 WORKSTATION' }).click();
  await page.getByRole('button', { name: 'Attach connector' }).click();
  await page.getByRole('button', { name: 'Close panel' }).click();
  await page.getByRole('button', { name: 'SW-01 SWITCH' }).click();
  await page.getByRole('button', { name: 'Attach connector' }).first().click();
  await page.getByRole('button', { name: 'terminal', exact: true }).click();
  for (const command of [
    'enable',
    'configure terminal',
    'hostname SW-LAB',
    'enable secret chosen-password',
    'end',
    'copy running-config startup-config',
  ]) {
    await page.getByLabel('Console command').fill(command);
    await page.getByRole('button', { name: 'Execute', exact: true }).click();
  }
  await expect(page.getByLabel('Console output')).toContainText('Startup configuration saved');
  await page.getByRole('button', { name: 'Close panel' }).click();
  await page.getByRole('button', { name: 'Tool Tablet' }).click();
  await page.getByRole('button', { name: 'Link Inspector Follow' }).click();
  await expect(page.getByRole('region', { name: 'Link Inspector', exact: true })).toContainText('LINK UP');
  await page.getByRole('button', { name: 'Detach' }).last().click();
  await expect(page.getByRole('region', { name: 'Link Inspector', exact: true })).toContainText('LINK DOWN');
});
test('empty freeplay spawns devices and keeps independent saves', async ({ page }) => {
  await page.getByRole('button', { name: 'Freeplay sandbox' }).click();
  await page.getByRole('button', { name: 'Cables', exact: true }).click();
  await page.getByRole('button', { name: 'Start empty sandbox' }).click();
  await page.getByRole('button', { name: 'Cables', exact: true }).click();
  await page.getByRole('button', { name: '+ pc', exact: true }).click();
  await page.getByRole('button', { name: 'Save sandbox', exact: true }).click();
  await page.getByRole('button', { name: '+ switch', exact: true }).click();
  await page.getByRole('button', { name: 'Load sandbox', exact: true }).click();
  await page.getByRole('button', { name: 'Tool Tablet' }).click();
  await page.getByRole('button', { name: 'Network Map See' }).click();
  await expect(page.getByRole('region', { name: 'Network Map', exact: true })).toContainText('PC-1');
  await expect(page.getByRole('region', { name: 'Network Map', exact: true })).not.toContainText('SWITCH-2');
});
