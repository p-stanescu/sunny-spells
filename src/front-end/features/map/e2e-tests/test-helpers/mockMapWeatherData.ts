import type { Page } from '@playwright/test';
import { createMapWeatherData } from './createMapWeatherData.ts';

export async function mockMapWeatherData(page: Page): Promise<void> {
  const weatherData = createMapWeatherData();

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
}
