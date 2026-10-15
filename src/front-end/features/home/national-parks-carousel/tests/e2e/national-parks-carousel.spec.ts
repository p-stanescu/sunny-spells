import { expect, test, type Locator, type Page } from '@playwright/test';

import { createWeatherDataTestData } from '../../../../../../test-utils/createWeatherDataTestData.ts';

const carousel = (page: Page): Locator =>
  page.getByRole('region', { name: 'Nearby national park locations' });

test.beforeEach(async ({ page }) => {
  await page.route(
    '**/r2-signed-url?asset=weather-data-cache',
    async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          url: '/sunny-spells/weather-cache',
          expiresAt: '2026-08-17T18:00:00.000Z',
        }),
      });
    },
  );

  await page.route('**/sunny-spells/weather-cache', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(createWeatherDataTestData()),
    });
  });
});

test.describe('NationalParksCarouselContainer test cases', () => {
  test.describe('success test case', () => {
    test('displays nearby parks when location and weather data are available', async ({
      context,
      page,
    }) => {
      await context.grantPermissions(['geolocation'], {
        origin: 'http://127.0.0.1:4173',
      });
      await context.setGeolocation({
        latitude: 51.507351,
        longitude: -0.127758,
      });
      await page.goto('/home');

      await expect(carousel(page)).toBeVisible();
      await expect(carousel(page).locator('article')).toHaveCount(3);
    });
  });

  test.describe('failure test cases', () => {
    test('displays permission guidance when location permission is denied', async ({
      context,
      page,
    }) => {
      await context.grantPermissions([], {
        origin: 'http://127.0.0.1:4173',
      });

      await page.goto('/home');

      await expect(
        page.getByRole('heading', { name: 'National parks near you' }),
      ).toBeVisible();
      await expect(
        page.getByRole('alert', { name: 'Location access is off' }),
      ).toBeVisible();
      await expect(carousel(page)).not.toBeAttached();
    });

    test('displays loading and error states while weather data is pending and after it fails', async ({
      context,
      page,
    }) => {
      await context.grantPermissions(['geolocation'], {
        origin: 'http://127.0.0.1:4173',
      });
      await context.setGeolocation({
        latitude: 51.507351,
        longitude: -0.127758,
      });

      let finishWeatherRequest = (): void => {};
      const weatherRequestCanFinish = new Promise<void>((resolve) => {
        finishWeatherRequest = resolve;
      });

      await page.route('**/sunny-spells/weather-cache', async (route) => {
        await weatherRequestCanFinish;
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Weather data is unavailable' }),
        });
      });

      await page.goto('/home');
      await expect(
        page.getByRole('status', { name: 'Loading nearby parks' }),
      ).toBeVisible();
      await expect(carousel(page)).not.toBeAttached();

      const weatherResponse = page.waitForResponse(
        '**/sunny-spells/weather-cache',
      );
      finishWeatherRequest();
      await weatherResponse;
      await expect(
        page.getByRole('alert', { name: 'Nearby parks are unavailable' }),
      ).toBeVisible();
      await expect(carousel(page)).not.toBeAttached();
    });
  });
});
