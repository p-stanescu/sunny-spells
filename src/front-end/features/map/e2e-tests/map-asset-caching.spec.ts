import { expect, test } from '@playwright/test';
import { navigationItems } from '../../../components/organisms/navigation-bar/navigationItems.ts';
import { mockMapWeatherData } from './test-helpers/mockMapWeatherData.ts';

async function readCachedMapAssetUrls(): Promise<string[]> {
  const mapCache = await caches.open('map-assets');

  const cachedRequests = await mapCache.keys();

  const cachedMapAssetUrls = cachedRequests.map(({ url }) => url);

  return cachedMapAssetUrls;
}

test.use({
  hasTouch: true,
  /*
  Allow the real service worker because this test checks its asset cache.
  The shared configuration blocks service workers for other browser tests.
  */
  serviceWorkers: 'allow',
});

test('loads map assets only when Map opens and retains them after navigating away', async ({
  page,
  context,
}, testInfo) => {
  test.skip(
    testInfo.config.webServer?.command.includes('vite preview') !== true,
    'Built map assets and the service worker require a production build.',
  );

  const actualRequestedUrls: string[] = [];

  context.on('request', (request) => actualRequestedUrls.push(request.url()));

  await mockMapWeatherData(page);
  await page.goto('/home');
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);

  const mapAssetUrlPattern =
    /\/assets\/(?:map|maplibre-gl-worker|nationalParkBoundaries)-[^/]+\.(?:js|css|json)$/;

  expect(actualRequestedUrls).not.toContainEqual(
    expect.stringMatching(mapAssetUrlPattern),
  );

  const nationalParkBoundariesResponse = page.waitForResponse(
    /\/assets\/nationalParkBoundaries-[^/]+\.json$/,
  );

  await page.getByRole('link', { name: 'Map', exact: true }).tap();
  await nationalParkBoundariesResponse;

  const expectedMapAssetUrls = [
    expect.stringMatching(/\/map-[^/]+\.js$/),
    expect.stringMatching(/\/maplibre-gl-worker-[^/]+\.js$/),
    expect.stringMatching(/\/map-[^/]+\.css$/),
    expect.stringMatching(/\/nationalParkBoundaries-[^/]+\.json$/),
  ];

  await expect
    .poll(() => page.evaluate(readCachedMapAssetUrls))
    .toEqual(expect.arrayContaining(expectedMapAssetUrls));

  const expectedRetainedMapAssetUrls = await page.evaluate(
    readCachedMapAssetUrls,
  );

  const otherPages = navigationItems.filter(
    ({ destination }) => destination !== '/map',
  );

  for (const { label, destination } of otherPages) {
    await page.getByRole('link', { name: label, exact: true }).tap();
    await expect(page).toHaveURL(destination);
  }

  const actualCachedMapAssetUrls = await page.evaluate(readCachedMapAssetUrls);

  expect(actualCachedMapAssetUrls).toEqual(
    expect.arrayContaining(expectedRetainedMapAssetUrls),
  );
});
