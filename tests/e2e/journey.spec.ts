import { test, expect } from '@playwright/test';
test.setTimeout(120000);
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/');
});
async function professor(page: any, level: string) {
  await page.getByRole('button', { name: 'Professor view' }).click();
  await page.getByLabel('Chapter', { exact: true }).selectOption(level);
  await page.getByRole('button', { name: 'Enter chapter' }).click();
}
async function solve(page: any) {
  await page.getByRole('button', { name: 'Solve It For Me', exact: true }).click();
  await page.locator('.demo-playback details').evaluate((el) => el.setAttribute('open', ''));
  await page.getByRole('button', { name: 'Skip Animation', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'PROFESSOR DEMONSTRATION COMPLETE', exact: true }),
  ).toBeVisible();
}
test('L00 returns to Pip and preserves L01 invitation until teleport confirmation', async ({ page }) => {
  await professor(page, 'L00');
  await expect(page.locator('.npc-label')).toHaveCount(0);
  const before = await page.evaluate(() => localStorage.getItem('netvrse-new-save-student'));
  await page.getByRole('button', { name: 'Solve It For Me', exact: true }).click();
  await page.locator('.demo-playback').getByRole('button', { name: 'Pause', exact: true }).click();
  await page.getByRole('button', { name: 'Next Step', exact: true }).click();
  await page.locator('.demo-playback details').evaluate((el) => el.setAttribute('open', ''));
  await page.getByRole('button', { name: 'Replay Step', exact: true }).click();
  await page.locator('.demo-playback details').evaluate((el) => el.setAttribute('open', ''));
  await page.getByRole('button', { name: 'Skip Animation', exact: true }).click();
  await expect(page.getByText('Score: Demonstration Only', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Continue to Concourse Plaza', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Story dialogue', exact: true })).toContainText(
    'Where did you vanish',
    { timeout: 15000 },
  );
  await expect(page.locator('.npc-label')).toContainText('Pip');
  for (let i = 0; i < 3; i++)
    await page
      .getByRole('region', { name: 'Story dialogue', exact: true })
      .getByRole('button', { name: /Next|Continue/ })
      .click();
  for (let i = 0; i < 6; i++) {
    const signal = page.getByRole('region', { name: 'SIGNAL dialogue', exact: true });
    if (await signal.count()) await signal.getByRole('button', { name: 'Next →', exact: true }).click();
    else
      await page
        .getByRole('region', { name: 'Story dialogue', exact: true })
        .getByRole('button', { name: /Next|Continue/ })
        .click();
  }
  await expect(page.getByRole('heading', { name: 'NEW TRAINING OPPORTUNITY', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Not Yet', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Teleport to Training Grounds', exact: true })).toHaveCount(
    0,
  );
  await page.getByRole('button', { name: 'Open SIGNAL', exact: true }).click();
  await page.getByRole('button', { name: 'Teleport to Training Grounds', exact: true }).click();
  await expect(page.getByRole('button', { name: 'SW-01 SWITCH' })).toBeVisible({ timeout: 15000 });
  await expect(page.locator('.npc-label')).toContainText('Pip');
  expect(await page.evaluate(() => localStorage.getItem('netvrse-new-save-student'))).toBe(before);
});
test('L01 and a later level solve through visible steps and return to their authored story locations', async ({
  page,
}) => {
  await professor(page, 'L01');
  await solve(page);
  await expect(page.getByText('Stars: Not Recorded', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Return to Story', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Story dialogue', exact: true })).toContainText(
    'Thanks for setting up my route',
    { timeout: 15000 },
  );
  await expect(page.getByRole('button', { name: 'SW-01 SWITCH' })).toHaveCount(0);
  await page.goto('/');
  await professor(page, 'L03');
  await solve(page);
  await page.getByRole('button', { name: 'Return to Story', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Story dialogue', exact: true })).toContainText(
    'connection restored today',
    { timeout: 15000 },
  );
});
test('normal student opening never exposes Professor solve controls', async ({ page }) => {
  await page.getByRole('button', { name: 'Begin your story' }).click();
  await expect(page.getByRole('button', { name: 'Solve It For Me', exact: true })).toHaveCount(0);
});
