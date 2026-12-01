import { expect, test } from '@playwright/test';
import { navigationItems } from '../../../components/organisms/navigation-bar/navigationItems.ts';
import { mockMapWeatherData } from './test-helpers/mockMapWeatherData.ts';

async function readCachedMapAssetPaths(): Promise<string[]> {
  const mapCache = await caches.open('map-assets');

  const cachedRequests = await mapCache.keys();

  const cachedMapAssetPaths = cachedRequests.map(
    ({ url }) => new URL(url).pathname,
  );

  return cachedMapAssetPaths;
}

test.use({
  hasTouch: true,
  geolocation: { latitude: 51.507351, longitude: -0.127758 },
  permissions: ['geolocation'],
  /*
  These tests need the real PWA service worker to verify that map assets are
  cached only after opening Map. Override the shared configuration that blocks it.
  */
  serviceWorkers: 'allow',
});

test.describe('Map asset loading and caching', () => {
  const mapAssetPath =
    /\/assets\/(?:map|maplibre-gl-worker)-[^/]+\.(?:js|css)$/;

  const expectedMapAssetPaths = [
    expect.stringMatching(/\/map-[^/]+\.js$/),
    expect.stringMatching(/\/maplibre-gl-worker-[^/]+\.js$/),
    expect.stringMatching(/\/map-[^/]+\.css$/),
  ];

  let actualRequestedMapAssetPaths: string[];

  test.beforeEach(async ({ page, context }, testInfo) => {
    test.skip(
      testInfo.config.webServer?.command.includes('vite preview') !== true,
      'Built chunks and the service worker are only available in a production build.',
    );

    actualRequestedMapAssetPaths = [];
    await mockMapWeatherData(page);

    context.on('request', (request) => {
      const pathname = new URL(request.url()).pathname;

      if (mapAssetPath.test(pathname) === true) {
        actualRequestedMapAssetPaths.push(pathname);
      }
    });

    await page.goto('/home');
    await expect(
      page.getByRole('heading', { name: 'National parks near you' }),
    ).toBeVisible();
    await page.waitForFunction(
      () => navigator.serviceWorker.controller !== null,
    );
  });

  test('does not download map assets on Home after the service worker activates', () => {
    expect(actualRequestedMapAssetPaths).toEqual([]);
  });

  test('downloads the map code, worker and styles when the user opens Map', async ({
    page,
  }) => {
    await page.getByRole('link', { name: 'Map', exact: true }).tap();

    await expect
      .poll(() => actualRequestedMapAssetPaths)
      .toEqual(expect.arrayContaining(expectedMapAssetPaths));
  });

  test('retains the downloaded map assets in the PWA cache after navigating to other pages', async ({
    page,
  }) => {
    await page.getByRole('link', { name: 'Map', exact: true }).tap();

    await expect
      .poll(() => page.evaluate(readCachedMapAssetPaths))
      .toEqual(expect.arrayContaining(expectedMapAssetPaths));

    const expectedRetainedMapAssetPaths = await page.evaluate(
      readCachedMapAssetPaths,
    );

    const otherPages = navigationItems.filter(
      ({ destination }) => destination !== '/map',
    );

    for (const { label, destination } of otherPages) {
      await page.getByRole('link', { name: label, exact: true }).tap();
      await expect(page).toHaveURL(destination);

      const actualCachedMapAssetPaths = await page.evaluate(
        readCachedMapAssetPaths,
      );

      expect(actualCachedMapAssetPaths).toEqual(
        expect.arrayContaining(expectedRetainedMapAssetPaths),
      );
    }
  });
});
