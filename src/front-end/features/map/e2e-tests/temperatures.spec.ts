import { test } from '@playwright/test';
import { expect, geowright } from 'geowright';
import { createMapWeatherData } from './test-helpers/createMapWeatherData.ts';

test.use({ hasTouch: true });

test.describe('Temperatures', () => {
  const weatherData = createMapWeatherData();
  const { cairngorms, northYorkMoors, dartmoor } = weatherData.nationalParks;
  const [overviewPoint, additionalPoint] = northYorkMoors.points;
  const parkLocation = {
    lng: overviewPoint.coordinate.lon,
    lat: overviewPoint.coordinate.lat,
  };

  test.beforeEach(async ({ page }) => {
    await page.route('**/r2-signed-url?asset=weather-data-cache', (route) =>
      route.fulfill({
        json: {
          url: '/sunny-spells/weather-cache',
          expiresAt: '2099-01-01T00:00:00.000Z',
        },
      }),
    );

    await page.route('**/sunny-spells/weather-cache', (route) =>
      route.fulfill({ json: weatherData }),
    );
  });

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

      for (let zoomStep = 0; zoomStep < 4; zoomStep += 1) {
        await map.doubleTapAt(parkLocation);
      }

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
      await page.route('**/sunny-spells/weather-cache', (route) =>
        route.fulfill({ status: 503, body: 'Weather data unavailable' }),
      );

      const failedWeatherResponse = page.waitForResponse(
        '**/sunny-spells/weather-cache',
      );

      await page.goto('/map');
      await failedWeatherResponse;

      const map = geowright(page, { failureScreenshots: false });

      for (let zoomStep = 0; zoomStep < 4; zoomStep += 1) {
        await map.doubleTapAt(parkLocation);
      }

      await expect(map).toHaveFeature({
        layer: 'national-park-boundaries-outline',
        where: { id: northYorkMoors.id },
      });
      await expect(map).not.toHaveFeature({ source: 'weather-points' });
    });
  });
});
