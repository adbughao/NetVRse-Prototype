import { test, expect } from '@playwright/test';
test('all generated character portraits load in the asset library', async ({ page }) => {
  await page.goto('/assets/preview.html');
  await expect(page.getByRole('img')).toHaveCount(8);
  await expect
    .poll(() =>
      page
        .locator('img')
        .evaluateAll((images) =>
          images.every(
            (image) => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0,
          ),
        ),
    )
    .toBe(true);
  await page.screenshot({ path: 'docs/preview-characters.png', fullPage: true });
  await page.locator('#emotion').selectOption('concerned');
  await expect
    .poll(() =>
      page
        .locator('img')
        .evaluateAll((images) =>
          images.every(
            (image) => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0,
          ),
        ),
    )
    .toBe(true);
});
