import { expect, test } from '@playwright/test';

import { r2Origin } from '../../../../deployment.config.ts';
import { createWeatherDataTestData } from '../../../test-utils/createWeatherDataTestData.ts';

const weatherUrl = `${r2Origin}/weather-data/geo-location-weather-data.json`;

test.use({
  serviceWorkers: 'allow',
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
});

test.beforeEach(async ({ context }, testInfo) => {
  test.skip(
    testInfo.config.webServer?.command.includes('vite preview') !== true,
    'Offline caching and updates require the built service worker.',
  );

  // Context routes also handle requests made by the service worker.
  await context.route('**/r2-signed-url?asset=weather-data-cache', (route) =>
    route.fulfill({
      headers: { 'access-control-allow-origin': '*' },
      json: {
        url: `${weatherUrl}?X-Amz-Signature=first`,
        expiresAt: '2099-01-01T00:00:00.000Z',
      },
    }),
  );
  await context.route(`${weatherUrl}*`, (route) =>
    route.fulfill({
      headers: {
        'access-control-allow-origin': '*',
        date: new Date().toUTCString(),
      },
      json: createWeatherDataTestData(),
    }),
  );
});

test('reloads offline with cached weather, viewed photos and marker sprites', async ({
  page,
  context,
}) => {
  await page.goto('/home');
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await page.reload();
  await expect(
    page.getByRole('region', { name: 'Nearby national park locations' }),
  ).toBeVisible();

  await expect
    .poll(() =>
      page.evaluate(async () => {
        const data = await caches.open('weather-data');
        const images = await caches.open('app-images');
        return (
          (await data.keys()).length > 0 && (await images.keys()).length > 0
        );
      }),
    )
    .toBe(true);

  // Stop fulfilling requests so offline assertions exercise the real caches.
  await context.unrouteAll({ behavior: 'wait' });
  await context.setOffline(true);
  await page.reload();
  await expect(
    page.getByRole('region', { name: 'Nearby national park locations' }),
  ).toBeVisible();

  const cachedResourcesWork = await page.evaluate(async () => {
    const images = await caches.open('app-images');
    const [photo] = await images.keys();
    const resources = [
      photo.url,
      '/map/temperature-markers/sprite.png',
      '/map/temperature-markers/sprite.json',
      '/map/temperature-markers/sprite@2x.png',
      '/map/temperature-markers/sprite@2x.json',
    ];
    const responses = await Promise.all(resources.map((url) => fetch(url)));
    return responses.every((response) => response.ok);
  });
  expect(cachedResourcesWork).toBe(true);

  // Rotating signatures must reuse the same cached weather object.
  for (const signature of ['second', 'third']) {
    const generatedAt = await page.evaluate(async (url) => {
      const response = await fetch(url);
      const data = await response.json();
      return data.generatedAt;
    }, `${weatherUrl}?X-Amz-Signature=${signature}`);
    expect(generatedAt).toBe(createWeatherDataTestData().generatedAt);
  }

  // An old response must not be presented indefinitely when offline.
  await page.evaluate(async (url) => {
    const cache = await caches.open('weather-data');
    const response = await cache.match(url);
    if (!response) throw new Error('Expected a cached weather snapshot');
    const headers = new Headers(response.headers);
    headers.set('date', new Date(Date.now() - 16 * 60 * 1000).toUTCString());
    await cache.put(url, new Response(await response.text(), { headers }));
  }, weatherUrl);
  const expiredResponseFails = await page.evaluate(async (url) => {
    try {
      const response = await fetch(url);
      return !response.ok;
    } catch {
      return true;
    }
  }, weatherUrl);
  expect(expiredResponseFails).toBe(true);
});

test('reloads an open app when a replacement service worker activates', async ({
  page,
}) => {
  await page.goto('/national-parks');
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await page.evaluate(() => {
    document.documentElement.dataset.beforeUpdate = 'true';
  });

  // A new script URL installs a replacement using the real generated worker.
  await page.evaluate(async () => {
    await navigator.serviceWorker.register('/sw.js?update-test=1', {
      scope: '/',
    });
  });
  await expect(page.locator('html')).not.toHaveAttribute('data-before-update');
  await expect(
    page.getByRole('navigation', { name: 'Primary navigation' }),
  ).toBeVisible();
});
