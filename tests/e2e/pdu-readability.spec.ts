import { test, expect } from '@playwright/test';
test.setTimeout(120000);
test('Freeplay sends, animates and inspects a PDU at a switch and invalidates an old topology', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/');
  page.setDefaultTimeout(15000);
  await page.getByRole('button', { name: 'Freeplay sandbox' }).click();
  await page.getByRole('button', { name: /Send PDU \/ Simulation/ }).click();
  const panel = page.getByRole('region', { name: 'PDU Simulation', exact: true });
  await panel.getByRole('combobox', { name: 'PDU source', exact: true }).selectOption('PC-01');
  await panel.getByLabel('PDU destination IP', { exact: true }).fill('192.168.1.20');
  await panel.getByRole('button', { name: 'Send PDU', exact: true }).click();
  await expect(panel.getByRole('status')).toContainText(/Playing|Event/);
  await panel.getByRole('button', { name: 'Pause PDU', exact: true }).click();
  await panel.getByRole('button', { name: /SW-01 · request · Receive and forward/ }).click();
  await expect(panel).toContainText('Inbound link frame');
  await expect(panel).toContainText('PC-01 / ETH0 → SW-01 / ETH1');
  await expect(panel).toContainText('SW-01 / ETH2 → PC-02 / ETH0');
  await panel.getByRole('button', { name: 'Inspect device SW-01', exact: true }).click();
  const device = page.getByRole('region', { name: 'SW-01 · Device Inspector', exact: true });
  await expect(device).toContainText('PDU events at SW-01');
  await expect(device).toContainText('192.168.1.20');
  await device.getByRole('button', { name: 'Minimize SW-01 · Device Inspector', exact: true }).click();
  await panel.getByRole('button', { name: 'Minimize PDU Simulation', exact: true }).click();
  await expect(page.getByRole('button', { name: /Inspect PDU-.* at SW-01/ })).toBeVisible();
  await page.screenshot({ path: 'docs/pdu-envelope.png' });
  await page.getByRole('button', { name: 'Restore PDU Simulation', exact: true }).click();
  await page.getByRole('button', { name: 'Focus PDU Simulation', exact: true }).click();
  await panel.getByRole('button', { name: /PC-01 · reply · Echo reply delivered/ }).click();
  await expect(panel.getByRole('status')).toContainText('request and reply delivered');
  await panel.getByRole('button', { name: 'Replay PDU', exact: true }).click();
  await expect(panel.getByRole('status')).toContainText('Event 1');
  await page.getByRole('button', { name: 'Tool Tablet', exact: true }).click();
  await page
    .getByRole('region', { name: 'Tool Tablet', exact: true })
    .getByRole('button', { name: /Link Inspector/ })
    .click();
  await page
    .getByRole('region', { name: 'Link Inspector', exact: true })
    .getByRole('button', { name: 'Detach', exact: true })
    .first()
    .click();
  await page.getByRole('button', { name: 'Focus PDU Simulation', exact: true }).click();
  await expect(panel.getByRole('status')).toContainText('OLD TOPOLOGY');
  await expect(panel.getByRole('button', { name: 'Play PDU', exact: true })).toBeDisabled();
  await page.screenshot({ path: 'docs/pdu-simulation.png' });
  expect(await page.evaluate(() => localStorage.getItem('netvrse-new-save-student'))).toBeNull();
});
test('teaching uses numbered actions and colored boxes; demo highlights Generator, command and Execute', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/?teaching-preview=L01&practice=1');
  const teaching = page.getByRole('region', { name: 'SIGNAL guided teaching dialogue', exact: true });
  await expect(teaching.locator('.memory-card').first()).toBeVisible();
  await expect(teaching.locator('.note-definition').first()).toBeVisible();
  await expect(teaching.locator('.action-recipe ol')).toHaveCount(1);
  const controls = page.getByRole('complementary', { name: 'Professor demonstration controls' });
  await controls.getByRole('button', { name: 'Solve It For Me', exact: true }).click();
  for (let i = 0; i < 35; i++) {
    await controls.getByRole('button', { name: 'Next Step', exact: true }).click();
    if ((await controls.locator('h3').innerText()).startsWith('Select enable in SW-01')) break;
  }
  await expect(page.locator('[data-demo-control="generator:template"]')).toBeVisible();
  await expect(page.locator('.demo-action-ring:not(.next-control)').first()).toBeVisible();
  await controls.getByRole('button', { name: 'Next Step', exact: true }).click();
  await expect(page.getByLabel('Console command', { exact: true })).toHaveValue('enable');
  await controls.getByRole('button', { name: 'Next Step', exact: true }).click();
  await expect(page.locator('.demo-command-echo').last()).toContainText('enable');
  await expect(controls.locator('.result-callout').first()).toContainText('Privileged EXEC');
  const ring = page.locator('[data-demo-highlight="terminal:execute"]:not(.next-control)');
  await expect(ring).toBeVisible();
  await expect
    .poll(async () => {
      const target = (await page.locator('[data-demo-control="terminal:execute"]').boundingBox())!;
      const bounds = (await ring.boundingBox())!;
      return Math.abs(bounds.y - (target.y - 3));
    })
    .toBeLessThan(5);
  await page.screenshot({ path: 'docs/readable-demo.png' });
});
