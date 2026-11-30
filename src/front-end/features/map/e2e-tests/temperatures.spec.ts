import { expect, test, type Page } from '@playwright/test';
import type { WeatherDataPoint } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

import { mapWeatherData } from './map-page.fixture.ts';
import type { RenderedTemperatureMarker } from './map-page.types.ts';
import {
  mockMapWeatherData,
  openMapFromNavigation,
  zoomIntoNorthYorkMoors,
} from './map-page.setup.ts';

function expectedTemperatureMarker({
  coordinate,
  weather,
}: WeatherDataPoint): ReturnType<typeof expect.objectContaining> {
  const expectedTemperatureLabel = `${Math.round(weather.temperature.value)}°C`;

  const expectedMarker = expect.objectContaining({
    geometry: {
      type: 'Point',
      coordinates: [
        // MapLibre rounds coordinates to its tile grid at overview zoom levels.
        expect.closeTo(coordinate.lon, 2),
        expect.closeTo(coordinate.lat, 2),
      ],
    },
    temperatureLabel: expectedTemperatureLabel,
    markerImage: 'temperatures:pin',
  });

  return expectedMarker;
}

async function readRenderedTemperatureMarkers(
  page: Page,
): Promise<RenderedTemperatureMarker[] | undefined> {
  const actualTemperatureMarkers = await page.evaluate(() => {
    const renderedFeatures =
      globalThis.__mapPageE2EMap?.queryRenderedFeatures();

    const temperatureMarkers = renderedFeatures?.flatMap(
      ({ geometry, layer }) => {
        if (layer.source === 'weather-points' && layer.type === 'symbol') {
          const temperatureMarker: RenderedTemperatureMarker = {
            geometry,
            temperatureLabel: layer.layout?.['text-field']?.toString(),
            markerImage: layer.layout?.['icon-image'],
          };

          return [temperatureMarker];
        }

        return [];
      },
    );

    return temperatureMarkers;
  });

  return actualTemperatureMarkers;
}

test.use({
  geolocation: { latitude: 51.507351, longitude: -0.127758 },
  permissions: ['geolocation'],
});
test.beforeEach(async ({ page }) => {
  await mockMapWeatherData(page);
});

test.describe('Temperatures', () => {
  const { cairngorms, northYorkMoors, dartmoor } = mapWeatherData.nationalParks;

  test.describe('success test cases', () => {
    test('shows temperature markers across the UK when the map first opens', async ({
      page,
    }) => {
      const expectedOverviewMarkers = [
        cairngorms,
        northYorkMoors,
        dartmoor,
      ].map(({ points }) => expectedTemperatureMarker(points[0]));

      await openMapFromNavigation(page);

      await expect
        .poll(() => readRenderedTemperatureMarkers(page))
        .toEqual(expect.arrayContaining(expectedOverviewMarkers));
    });

    test('reveals more temperature markers within a park as the user zooms in', async ({
      page,
    }) => {
      const expectedOverviewMarker = expectedTemperatureMarker(
        northYorkMoors.points[0],
      );

      const expectedAdditionalMarker = expectedTemperatureMarker(
        northYorkMoors.points[1],
      );

      await openMapFromNavigation(page);

      await expect
        .poll(() => readRenderedTemperatureMarkers(page))
        .toContainEqual(expectedOverviewMarker);
      const actualOverviewMarkers = await readRenderedTemperatureMarkers(page);

      expect(actualOverviewMarkers).not.toContainEqual(
        expectedAdditionalMarker,
      );

      await zoomIntoNorthYorkMoors(page);

      await expect
        .poll(() => readRenderedTemperatureMarkers(page))
        .toEqual(
          expect.arrayContaining([
            expectedOverviewMarker,
            expectedAdditionalMarker,
          ]),
        );
    });
  });

  test.describe('failure test cases', () => {
    test('lets the user view the park boundaries when temperatures cannot be loaded', async ({
      page,
    }) => {
      await page.route('**/sunny-spells/weather-cache', async (route) => {
        await route.fulfill({ status: 503, body: 'Weather data unavailable' });
      });

      const failedWeatherResponse = page.waitForResponse(
        '**/sunny-spells/weather-cache',
      );

      await openMapFromNavigation(page);
      await failedWeatherResponse;
      await zoomIntoNorthYorkMoors(page);

      await expect
        .poll(() =>
          page.evaluate(() => {
            const renderedBoundaries =
              globalThis.__mapPageE2EMap?.queryRenderedFeatures({
                layers: ['national-park-boundaries-outline'],
              });

            const actualParkIds = renderedBoundaries?.map(
              ({ properties }) => properties.id,
            );

            return actualParkIds;
          }),
        )
        .toContain(northYorkMoors.id);

      const actualTemperatureMarkers =
        await readRenderedTemperatureMarkers(page);

      expect(actualTemperatureMarkers).toEqual([]);
    });
  });
});
