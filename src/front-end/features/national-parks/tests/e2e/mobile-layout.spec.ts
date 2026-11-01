import { expect, test } from '@playwright/test';

for (const width of [320, 390, 430]) {
  test(`national parks content fits at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 932 });
    await page.goto('/national-parks');
    await expect(
      page.getByRole('heading', { name: 'National Parks', exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  });
}
