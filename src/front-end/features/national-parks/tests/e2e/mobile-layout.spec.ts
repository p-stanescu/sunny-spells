import { expect, test } from '@playwright/test';

// The visual regression suite already checks overflow at 320px and 390px.
test('national parks content fits at 430px', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 932 });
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
