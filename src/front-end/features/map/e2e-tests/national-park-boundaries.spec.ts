import { expect, test } from '@playwright/test';
import { mapWeatherData } from './map-page.fixture.ts';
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

test.describe('National park boundaries', () => {
  test('opens the map from Home, sees park borders and zooms in to read a park name', async ({
    page,
  }) => {
    await openMapFromNavigation(page);

    for (const layerId of [
      'national-park-boundaries-fill',
      'national-park-boundaries-outline',
    ]) {
      await expect
        .poll(() =>
          page.evaluate(
            (id) =>
              globalThis.__mapPageE2EMap
                ?.queryRenderedFeatures({ layers: [id] })
                .map(({ properties }) => properties.id),
            layerId,
          ),
        )
        .toContain(northYorkMoors.id);
    }

    await zoomIntoNorthYorkMoors(page);

    await expect
      .poll(() =>
        page.evaluate(() =>
          globalThis.__mapPageE2EMap
            ?.queryRenderedFeatures({
              layers: ['national-park-boundaries-label'],
            })
            .map(({ properties }) => properties.name),
        ),
      )
      .toContain(northYorkMoors.name);
  });
});
