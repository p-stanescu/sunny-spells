import { expect, test } from '@playwright/test';

import { mockWeatherData } from '../../../../tests/e2e-tests/visual-regression.helpers.ts';

test.beforeEach(async ({ page }) => {
  await mockWeatherData(page);
});

test('keeps splash artwork within 430 by 932', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 932 });
  await page.goto('/');
  const artwork = page
    .locator('section')
    .filter({
      has: page.getByRole('heading', { name: 'Sunny spells' }),
    })
    .locator('img');
  await expect(artwork).toBeVisible();
  await expect(artwork).toBeInViewport({ ratio: 1 });
});
