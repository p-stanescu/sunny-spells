import type { Page } from '@playwright/test';
import { r2SignedUrlResponse } from '../../../../weather-data/r2-signed-url/tests/r2SignedUrlFixture.ts';
import { createMapWeatherData } from './createMapWeatherData.ts';

export async function mockMapWeatherData(
  page: Page,
  weatherData = createMapWeatherData(),
): Promise<void> {
  await page.route('**/r2-signed-url?asset=weather-data-cache', (route) =>
    route.fulfill({ json: r2SignedUrlResponse }),
  );
  await page.route(r2SignedUrlResponse.url, (route) =>
    route.fulfill({ json: weatherData }),
  );
}
