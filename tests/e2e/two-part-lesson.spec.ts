import { test, expect } from '@playwright/test';
test.setTimeout(600000);
test('L01 full-answer teaching conversation configures the network through UI, then resets into DIY', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('netvrse-new-safety', 'yes'));
  await page.goto('/');
  page.setDefaultTimeout(15000);
  await page.getByRole('button', { name: 'Professor view' }).click();
  await page.getByLabel('Chapter', { exact: true }).selectOption('L01');
  await page.getByRole('button', { name: 'Preview hands-on practice dialogue', exact: true }).click();
  const dialogue = page.getByRole('region', { name: 'SIGNAL guided teaching dialogue', exact: true });
  await expect(dialogue).toContainText('PART 1 OF 2');
  async function focusDialogue() {
    await page.getByRole('button', { name: 'Focus guided dialogue', exact: true }).click();
  }
  async function inspector(target: string) {
    await focusDialogue();
    await dialogue.getByRole('button', { name: `Show ${target}`, exact: true }).click();
    return page.getByRole('region', { name: `${target} · Device Inspector`, exact: true });
  }
  async function run(target: string, commands: string[]) {
    const panel = await inspector(target);
    await panel.getByRole('button', { name: 'terminal', exact: true }).click();
    for (const command of commands) {
      await panel.getByLabel('Console command').fill(command);
      await panel.getByRole('button', { name: 'Execute', exact: true }).click();
    }
  }
  let completed = false;
  for (let i = 0; i < 200; i++) {
    if (await dialogue.getByRole('button', { name: 'Begin Do It Yourself', exact: true }).count()) {
      completed = true;
      break;
    }
    const next = dialogue.getByRole('button', { name: 'Next instruction →', exact: true });
    if (await next.isEnabled()) {
      await focusDialogue();
      await next.click();
      continue;
    }
    const action = (await dialogue.locator('.action-recipe li').allTextContents()).join(' ');
    const show = dialogue.getByRole('button', { name: /^Show / });
    const target = (await show.count()) ? (await show.innerText()).replace('Show ', '').trim() : '';
    async function inventory() {
      await page.getByRole('button', { name: 'Cables', exact: true }).click();
      return page.getByRole('region', { name: 'Equipment Inventory', exact: true });
    }
    async function links() {
      const inv = await inventory();
      await inv.getByRole('button', { name: 'Inspect, reconnect or return a cable', exact: true }).click();
      return page.getByRole('region', { name: 'Link Inspector', exact: true });
    }
    if (action.startsWith('Click Cables')) {
      await inventory();
      continue;
    }
    if (action === 'Click Take selected cable.') {
      const inv = await inventory();
      await inv.getByRole('button', { name: 'Take selected cable', exact: true }).click();
      continue;
    }
    if (action.includes('Cable tray choose')) {
      const inv = await inventory();
      await inv.getByLabel('Cable tray').selectOption('straight');
      continue;
    }
    if (action.includes('Inspect, reconnect or return a cable')) {
      await links();
      continue;
    }
    if (action.includes('Click Detach')) {
      const link = await links();
      await link
        .locator('article')
        .filter({ hasText: 'PC-02 / ETH0' })
        .getByRole('button', { name: 'Detach', exact: true })
        .last()
        .click();
      continue;
    }
    if (action.includes('Attach connector')) {
      const panel = await inspector(target);
      await panel.getByRole('button', { name: 'info', exact: true }).click();
      const port = action.match(/ETH[0-9]+/g)!.at(-1)!;
      await panel
        .locator('.port-row')
        .filter({ has: page.getByText(port, { exact: true }) })
        .getByRole('button', { name: 'Attach connector', exact: true })
        .click();
      continue;
    }
    if (action.includes('Inspect socket beside ETH0')) {
      const panel = await inspector(target);
      await panel.getByRole('button', { name: 'info', exact: true }).click();
      await panel.getByRole('button', { name: 'Inspect socket', exact: true }).click();
      continue;
    }
    if (
      action.includes('3D device') ||
      action.includes('Show SW-01') ||
      action.includes('Open Device Inspector')
    ) {
      await inspector(target);
      continue;
    }
    if (action.includes('Select Terminal')) {
      const panel = await inspector(target);
      await panel.getByRole('button', { name: 'terminal', exact: true }).click();
      continue;
    }
    if (action.includes('Expand ETH0')) {
      const panel = await inspector(target);
      await panel.getByRole('button', { name: 'config', exact: true }).click();
      await panel
        .locator('details')
        .filter({ has: page.getByText(/^ETH0 /) })
        .locator('summary')
        .click();
      continue;
    }
    if (action.startsWith('Click generator') || action.startsWith('Open generator')) {
      const panel = await inspector(target);
      await panel.getByRole('button', { name: 'generator', exact: true }).click();
      if (action.includes('enable secret')) {
        await panel.getByRole('combobox', { name: 'Command', exact: true }).selectOption('enable secret');
        await panel.getByLabel('Your parameter values').fill('demo-protected');
      }
      continue;
    }
    if (action.includes('Command selector choose configure terminal')) {
      const panel = await inspector(target);
      await panel.getByRole('combobox', { name: 'Command', exact: true }).selectOption('configure terminal');
      continue;
    }
    if (action.startsWith('Click Copy to terminal')) {
      const panel = await inspector(target);
      await panel.getByRole('button', { name: 'Copy to terminal', exact: true }).click();
      continue;
    }
    const command =
      action.match(/Execute (.+?) as one command/)?.[1] || action.match(/Execute (show interfaces) in /)?.[1];
    if (command) {
      await run(target, [command]);
      continue;
    }
    throw Error(`No UI handler for required action: ${action}`);
  }
  expect(completed).toBe(true);
  await expect(dialogue).toContainText('PART 2 OF 2');
  await dialogue.getByRole('button', { name: 'Begin Do It Yourself', exact: true }).click();
  await expect(dialogue).toHaveCount(0);
  const work = page.getByRole('region', { name: 'Work Order Board', exact: true });
  await expect(work).toContainText('PART 2 OF 2');
  await expect(work.getByRole('button', { name: 'Restart DIY attempt', exact: true })).toBeVisible();
  await work.getByRole('button', { name: 'Repeat guided teaching', exact: true }).click();
  await expect(dialogue).toContainText('PART 1 OF 2');
  await expect(dialogue).toContainText('We will build my local delivery route together');
  expect(await page.evaluate(() => localStorage.getItem('netvrse-new-save-student'))).toBeNull();
});
