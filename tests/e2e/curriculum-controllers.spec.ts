import { test, expect } from '@playwright/test';
test.setTimeout(120000);
test('Professor shortcut stays clear of both controller overlays and can minimize', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/?teaching-preview=L01&practice=1');
  const shortcut = page.getByRole('complementary', { name: 'Professor demonstration controls' });
  await shortcut.getByRole('button', { name: 'Choose chapter / scene', exact: true }).click();
  const picker = page.getByRole('region', { name: 'Guided Professor View', exact: true });
  await picker.getByRole('button', { name: 'Toggle controller overlay', exact: true }).click();
  await picker.getByRole('button', { name: 'Minimize Guided Professor View', exact: true }).click();
  for (const size of [
    { width: 1440, height: 1000 },
    { width: 1000, height: 720 },
    { width: 1280, height: 600 },
  ]) {
    await page.setViewportSize(size);
    await expect(page.locator('.controllers')).toBeVisible();
    const a = (await shortcut.boundingBox())!,
      b = (await page.locator('.controllers').boundingBox())!;
    expect(
      a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y,
    ).toBe(true);
  }
  await shortcut.getByRole('button', { name: 'Minimize Professor tools', exact: true }).click();
  await expect(shortcut.getByRole('button', { name: 'Solve It For Me', exact: true })).toHaveCount(0);
  await shortcut.getByRole('button', { name: 'Expand Professor tools', exact: true }).click();
  await expect(shortcut.getByRole('button', { name: 'Solve It For Me', exact: true })).toBeVisible();
});
test('higher-level Professor jump provides earlier-skill definitions and definitions for actual demo commands', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/?teaching-preview=L11&practice=1');
  const dialogue = page.getByRole('region', { name: 'SIGNAL guided teaching dialogue', exact: true });
  await expect(dialogue).toContainText('Definition:');
  await expect(dialogue).toContainText('Meaning:');
  await expect(dialogue).toContainText('Why we do it:');
  await dialogue.getByText(/Review earlier skills/).click();
  await dialogue
    .getByText('DHCP allocation and leases · introduced in L08 · review recommended', { exact: true })
    .click();
  await expect(dialogue).toContainText('DHCP lends a client');
  await dialogue.getByText(/Review earlier skills/).click();
  await page
    .getByRole('complementary', { name: 'Professor demonstration controls' })
    .getByRole('button', { name: 'Solve It For Me', exact: true })
    .click();
  const controls = page.getByRole('complementary', { name: 'Professor demonstration controls' });
  await controls.getByRole('button', { name: 'Next Step', exact: true }).click();
  await expect(controls).toContainText('Definition:');
  await expect(controls).toContainText('Meaning:');
  await expect(controls).toContainText('Why we do it:');
});
