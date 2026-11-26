import { expect, test } from '@playwright/test';
import { mockMapWeatherData } from './map-page.setup.ts';

test.use({
  screenshot: 'off',
  trace: { mode: 'retain-on-failure', screenshots: false },
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
  serviceWorkers: 'allow',
});

test.describe('Map route loading success test cases', () => {
  test('downloads and caches map assets only when the map is opened', async ({
    page,
    context,
  }, testInfo) => {
    test.skip(
      testInfo.config.webServer?.command.includes('vite preview') !== true,
      'Built chunks and the service worker are only available in a production build.',
    );

    const mapAssetPath =
      /\/assets\/(?:map|maplibre-gl-worker)-[^/]+\.(?:js|css)$/;

    const requestedMapAssets: string[] = [];

    context.on('request', (request) => {
      const pathname = new URL(request.url()).pathname;

      if (mapAssetPath.test(pathname) === true) {
        requestedMapAssets.push(pathname);
      }
    });

    await mockMapWeatherData(page);

    await test.step('Home stays free of map downloads after PWA installation', async () => {
      await page.goto('/home');
      await expect(
        page.getByRole('heading', { name: 'National parks near you' }),
      ).toBeVisible();
      await page.evaluate(async () => {
        await navigator.serviceWorker.ready;
      });
      await expect
        .poll(() =>
          page.evaluate(() => navigator.serviceWorker.controller !== null),
        )
        .toBe(true);

      expect(requestedMapAssets).toEqual([]);
    });

    await test.step('Opening Map loads the map code, worker and styles', async () => {
      await page.getByRole('link', { name: 'Map', exact: true }).click();
      await expect(page).toHaveURL(/\/map$/);
      await expect(page.locator('.maplibregl-canvas')).toBeVisible();

      await expect
        .poll(() => requestedMapAssets)
        .toEqual(
          expect.arrayContaining([
            expect.stringMatching(/\/map-[^/]+\.js$/),
            expect.stringMatching(/\/maplibre-gl-worker-[^/]+\.js$/),
            expect.stringMatching(/\/map-[^/]+\.css$/),
          ]),
        );
    });

    await test.step('The PWA retains the downloaded map assets for reuse', async () => {
      await expect
        .poll(() =>
          page.evaluate(async () => {
            const mapCache = await caches.open('map-assets');

            const requests = await mapCache.keys();

            return requests.map((request) => new URL(request.url).pathname);
          }),
        )
        .toEqual(expect.arrayContaining([...new Set(requestedMapAssets)]));
    });
  });
});
