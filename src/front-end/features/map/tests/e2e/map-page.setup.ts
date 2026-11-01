import { expect, type Page } from '@playwright/test';

import { mapWeatherData } from './map-page.fixture.ts';
import {
  captureMapLibreInstance,
  waitForMapToFinishRendering,
} from './map-page.helpers.ts';

export async function mockMapWeatherData(page: Page): Promise<void> {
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
    await route.fulfill({ json: mapWeatherData });
  });
}

export async function openMap(
  page: Page,
  view: 'overview' | 'detail',
): Promise<void> {
  await page.goto('/map');
  await expect(
    page.getByRole('main').getByLabel('Interactive map of UK national parks'),
  ).toBeVisible();
  await captureMapLibreInstance(page);
  if (view === 'detail') {
    await page.evaluate(() =>
      globalThis.__mapPageE2EMap?.jumpTo({ center: [-3.2, 55.2], zoom: 6 }),
    );
  }
  await waitForMapToFinishRendering(page);
}
