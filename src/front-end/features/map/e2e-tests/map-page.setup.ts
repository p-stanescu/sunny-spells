import { expect, type Page } from '@playwright/test';

import { mapWeatherData } from './map-page.fixture.ts';
import {
  captureMapLibreInstance,
  waitForMapToFinishRendering,
  waitForMapZoom,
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

export async function openMapFromNavigation(page: Page): Promise<void> {
  await page.goto('/home');
  await page.getByRole('link', { name: 'Map', exact: true }).click();
  await expect(page).toHaveURL(/\/map$/);
  await expect(
    page.getByLabel('Interactive map of UK national parks'),
  ).toBeVisible();
  await captureMapLibreInstance(page);
  await page.waitForFunction(
    () =>
      globalThis.__mapPageE2EMap?.getLayer(
        'national-park-boundaries-outline',
      ) !== undefined,
  );
}

export async function zoomIntoNorthYorkMoors(page: Page): Promise<void> {
  const parkCoordinate =
    mapWeatherData.nationalParks.northYorkMoors.points[0].coordinate;

  const canvas = page.locator('.maplibregl-canvas');

  // Project a known park location only to choose where the user double-clicks.
  for (let zoomStep = 0; zoomStep < 4; zoomStep += 1) {
    const { x, y, zoom } = await page.evaluate(({ lon, lat }) => {
      const map = globalThis.__mapPageE2EMap!;

      const point = map.project([lon, lat]);
      return { x: point.x, y: point.y, zoom: map.getZoom() };
    }, parkCoordinate);

    await canvas.dblclick({ position: { x, y } });
    await waitForMapZoom(page, zoom + 1);
  }
}
