import { expect, type Page } from '@playwright/test';
export async function watchTeachingDemonstration(page: Page) {
  const dialogue = page.getByRole('region', { name: 'SIGNAL guided teaching dialogue', exact: true });
  await dialogue.getByRole('button', { name: 'Show me how — start demonstration', exact: true }).click();
  const practice = dialogue.getByRole('button', {
    name: 'Now let me try — restore practice network',
    exact: true,
  });
  for (let i = 0; i < 1000; i++) {
    if (await practice.isEnabled()) break;
    await dialogue.getByRole('button', { name: 'Next demonstration step', exact: true }).click();
  }
  await expect(practice).toBeEnabled();
  await practice.click();
  await expect(dialogue.getByRole('button', { name: 'Next instruction →', exact: true })).toBeVisible();
}
