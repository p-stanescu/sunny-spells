import { expect, test, type Page } from '@playwright/test';
import { mockMapWeatherData } from './map-page.setup.ts';

async function openMapFromHome(page: Page): Promise<void> {
  await page.getByRole('link', { name: 'Map', exact: true }).click();
  await expect(page).toHaveURL(/\/map$/);
  await expect(page.locator('.maplibregl-canvas')).toBeVisible();
}

async function readCachedMapAssetPaths(page: Page): Promise<string[]> {
  const actualCachedMapAssetPaths = await page.evaluate(async () => {
    const mapCache = await caches.open('map-assets');

    const cachedRequests = await mapCache.keys();

    const cachedMapAssetPaths = cachedRequests.map(
      (request) => new URL(request.url).pathname,
    );

    return cachedMapAssetPaths;
  });

  return actualCachedMapAssetPaths;
}

test.use({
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
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
    });
    await expect
      .poll(() =>
        page.evaluate(() => navigator.serviceWorker.controller !== null),
      )
      .toBe(true);
  });

  test('does not download map assets on Home after the service worker activates', () => {
    expect(actualRequestedMapAssetPaths).toEqual([]);
  });

  test('downloads the map code, worker and styles when the user opens Map', async ({
    page,
  }) => {
    await openMapFromHome(page);

    await expect
      .poll(() => actualRequestedMapAssetPaths)
      .toEqual(expect.arrayContaining(expectedMapAssetPaths));
  });

  test('retains the downloaded map assets in the PWA cache after navigating to other pages', async ({
    page,
  }) => {
    await openMapFromHome(page);

    await expect
      .poll(() => readCachedMapAssetPaths(page))
      .toEqual(expect.arrayContaining(expectedMapAssetPaths));

    const expectedRetainedMapAssetPaths = await readCachedMapAssetPaths(page);

    const otherPages = [
      { name: 'Home', path: '/home' },
      { name: 'National Parks', path: '/national-parks' },
    ];

    for (const destination of otherPages) {
      await page
        .getByRole('link', { name: destination.name, exact: true })
        .click();
      await expect(page).toHaveURL(destination.path);
      await expect(page.getByRole('main')).toBeVisible();

      const actualCachedMapAssetPaths = await readCachedMapAssetPaths(page);

      expect(actualCachedMapAssetPaths).toEqual(
        expect.arrayContaining(expectedRetainedMapAssetPaths),
      );
    }
  });
});
