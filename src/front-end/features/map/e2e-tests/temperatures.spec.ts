import { expect, test, type Page } from '@playwright/test';
import { mapWeatherData } from './map-page.fixture.ts';
import {
  captureMapLibreInstance,
  waitForMapToFinishRendering,
  waitForMapZoom,
} from './map-page.helpers.ts';
import {
  mockMapWeatherData,
  openMapFromNavigation,
  zoomIntoNorthYorkMoors,
} from './map-page.setup.ts';

const northYorkMoors = mapWeatherData.nationalParks.northYorkMoors;

test.use({
  trace: 'off',
  geolocation: { latitude: 51.507351, longitude: -0.127758 },
  permissions: ['geolocation'],
  serviceWorkers: 'block',
});
test.beforeEach(async ({ page }) => {
  await mockMapWeatherData(page);
});

test.describe('Temperatures', () => {
  test('sees weather markers in the overview and local temperatures after zooming into a park', async ({
    page,
  }) => {
    await openMapFromNavigation(page);

    await expect
      .poll(() =>
        page.evaluate(
          () =>
            globalThis.__mapPageE2EMap
              ?.queryRenderedFeatures()
              .filter(({ layer }) => layer.id.startsWith('weather-points-'))
              .length ?? 0,
        ),
      )
      .toBeGreaterThan(0);

    await zoomIntoNorthYorkMoors(page);

    await expectLocalTemperatures(page);
  });

  test('can still explore park boundaries when weather is unavailable', async ({
    page,
  }) => {
    await page.route('**/sunny-spells/weather-cache', (route) =>
      route.fulfill({
        status: 500,
        json: { error: 'Weather unavailable' },
      }),
    );

    await openMapFromNavigation(page);

    await expect
      .poll(() =>
        page.evaluate(
          () =>
            globalThis.__mapPageE2EMap?.queryRenderedFeatures({
              layers: ['national-park-boundaries-outline'],
            }).length ?? 0,
        ),
      )
      .toBeGreaterThan(0);

    const initialZoom = await page.evaluate(() =>
      globalThis.__mapPageE2EMap!.getZoom(),
    );

    await page.getByRole('button', { name: 'Zoom in', exact: true }).click();
    await waitForMapZoom(page, initialZoom + 1);
  });
  test('can leave while markers load and see temperatures when returning', async ({
    page,
  }) => {
    let finishDownload!: () => void;
    const download = new Promise<void>((resolve) => {
      finishDownload = resolve;
    });
    await page.route(
      '**/map/temperature-markers/sprite.png',
      async (route) => {
        await download;
        await route.continue();
      },
      { times: 1 },
    );
    const markerRequest = page.waitForRequest(
      '**/map/temperature-markers/sprite.png',
    );

    try {
      await page.goto('/home');
      await page.getByRole('link', { name: 'Map', exact: true }).click();
      await markerRequest;
      await page
        .getByRole('link', { name: 'National Parks', exact: true })
        .click();
      await expect(page).toHaveURL(/\/national-parks$/);
    } finally {
      finishDownload();
    }

    await page.getByRole('link', { name: 'Map', exact: true }).click();
    await captureMapLibreInstance(page);
    await waitForMapToFinishRendering(page);
    await zoomIntoNorthYorkMoors(page);
    await expectLocalTemperatures(page);
  });

  test('can zoom when marker images fail and sees temperatures after reopening the map', async ({
    page,
  }) => {
    await page.route('**/map/temperature-markers/sprite.png', (route) =>
      route.fulfill({ status: 503, body: 'Unavailable' }),
    );
    await openMapFromNavigation(page);

    const initialZoom = await page.evaluate(() =>
      globalThis.__mapPageE2EMap!.getZoom(),
    );

    await page.getByRole('button', { name: 'Zoom in', exact: true }).click();
    await waitForMapZoom(page, initialZoom + 1);
    await page.unroute('**/map/temperature-markers/sprite.png');
    await page
      .getByRole('link', { name: 'National Parks', exact: true })
      .click();
    await page.getByRole('link', { name: 'Map', exact: true }).click();
    await captureMapLibreInstance(page);
    await waitForMapToFinishRendering(page);
    await zoomIntoNorthYorkMoors(page);
    await expectLocalTemperatures(page);
  });
});

async function expectLocalTemperatures(page: Page): Promise<void> {
  const expectedTemperatureLabel = `${Math.round(northYorkMoors.points[0].weather.temperature.value)}°C`;

  await expect
    .poll(() =>
      page.evaluate(() =>
        globalThis.__mapPageE2EMap
          ?.queryRenderedFeatures({ layers: ['weather-points-local-label'] })
          .map(({ properties }) => properties.temperatureLabel),
      ),
    )
    .toContain(expectedTemperatureLabel);
}
