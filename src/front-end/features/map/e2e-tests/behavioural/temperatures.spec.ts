import { test } from '@playwright/test';
import { expect, geowright } from 'geowright';
import { r2SignedUrlResponse } from '../../../../weather-data/r2-signed-url/tests/r2SignedUrlFixture.ts';
import { createMapWeatherData } from '../test-helpers/createMapWeatherData.ts';
import { mockMapWeatherData } from '../test-helpers/mockMapWeatherData.ts';
import { zoomToPark } from '../test-helpers/zoomToPark.ts';

test.describe('Temperatures', () => {
  const weatherData = createMapWeatherData();

  const { cairngorms, northYorkMoors, dartmoor } = weatherData.nationalParks;

  const [overviewPoint, additionalPoint] = northYorkMoors.points;

  test.beforeEach(({ page }) => mockMapWeatherData(page, weatherData));

  test.describe('success test cases', () => {
    test('shows supplied temperature markers across the UK when the map first opens', async ({
      page,
    }) => {
      await page.goto('/map');

      const map = geowright(page, { failureScreenshots: false });

      for (const { points } of [cairngorms, northYorkMoors, dartmoor]) {
        const expectedTemperatureLabel = `${Math.round(points[0].weather.temperature.value)}°C`;

        await expect(map).toHaveFeature({
          layer: 'weather-points-broad-label',
          where: { temperatureLabel: expectedTemperatureLabel },
        });
      }
    });

    test('reveals additional temperatures within a park as the user zooms in', async ({
      page,
    }) => {
      await page.goto('/map');

      const map = geowright(page, { failureScreenshots: false });

      const expectedOverviewTemperature = `${Math.round(overviewPoint.weather.temperature.value)}°C`;

      const expectedAdditionalTemperature = `${Math.round(additionalPoint.weather.temperature.value)}°C`;

      const additionalTemperatureMarker = {
        source: 'weather-points',
        where: {
          populationRank: additionalPoint.populationRank,
          temperatureLabel: expectedAdditionalTemperature,
        },
      };

      await expect(map).toHaveFeature({
        layer: 'weather-points-broad-label',
        where: { temperatureLabel: expectedOverviewTemperature },
      });
      await expect(map).not.toHaveFeature(additionalTemperatureMarker);

      await zoomToPark(map, overviewPoint.coordinate);

      await expect(map).toHaveFeature({
        source: 'weather-points',
        where: {
          populationRank: overviewPoint.populationRank,
          temperatureLabel: expectedOverviewTemperature,
        },
      });
      await expect(map).toHaveFeature(additionalTemperatureMarker);
    });
  });

  test.describe('failure test cases', () => {
    test('lets the user explore park boundaries when temperatures cannot be loaded', async ({
      page,
    }) => {
      await page.route(r2SignedUrlResponse.url, (route) =>
        route.fulfill({ status: 503, body: 'Weather data unavailable' }),
      );

      const failedWeatherResponse = page.waitForResponse(
        r2SignedUrlResponse.url,
      );

      await page.goto('/map');
      await failedWeatherResponse;

      const map = geowright(page, { failureScreenshots: false });

      await zoomToPark(map, overviewPoint.coordinate);

      await expect(map).toHaveFeature({
        layer: 'national-park-boundaries-outline',
        where: { id: northYorkMoors.id },
      });
      await expect(map).not.toHaveFeature({ source: 'weather-points' });
    });
  });
});
