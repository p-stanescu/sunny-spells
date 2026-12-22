import { expect, test } from '@playwright/test';

import { createWeatherDataTestData } from '../../../../../back-end/application/weather-data-cache/tests/createWeatherDataTestData.ts';

test.beforeEach(async ({ page }) => {
  await page.route('**/r2-signed-url?asset=weather-data-cache', (route) =>
    route.fulfill({
      headers: { 'access-control-allow-origin': '*' },
      json: {
        url: '/visual-test-weather-cache',
        expiresAt: '2099-01-01T00:00:00.000Z',
      },
    }),
  );
  await page.route('**/visual-test-weather-cache', (route) =>
    route.fulfill({ json: createWeatherDataTestData() }),
  );
});

test('keeps splash artwork within 430 by 932', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 932 });
  await page.goto('/');
  const heading = page.getByRole('heading', { name: 'Sunny spells' });
  const artwork = page.locator('section').filter({ has: heading });
  await expect(artwork).toHaveCSS('background-image', /sunny-spells-overlay/);
  await expect(artwork).toBeInViewport({ ratio: 1 });
});
