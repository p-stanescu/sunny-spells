import { test } from '@playwright/test';
import { expect, geowright } from 'geowright';
import { createWeatherDataTestData } from '../../../../test-utils/createWeatherDataTestData.ts';

test('shows a supplied temperature on the map', async ({ page }) => {
  const weatherData = createWeatherDataTestData();

  await page.route(
    '**/r2-signed-url?asset=weather-data-cache',
    async (route) => {
      await route.fulfill({
        json: {
          url: '/sunny-spells/weather-cache',
          expiresAt: '2099-01-01T00:00:00.000Z',
        },
      });
    },
  );

  await page.route('**/sunny-spells/weather-cache', async (route) => {
    await route.fulfill({ json: weatherData });
  });

  await page.goto('/map');

  const map = geowright(page, { failureScreenshots: false });

  await expect(map).toHaveFeature({
    layer: 'weather-points-broad-label',
    where: { temperatureLabel: '14°C' },
  });
});
