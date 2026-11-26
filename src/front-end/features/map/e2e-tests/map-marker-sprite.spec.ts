import { expect, test } from '@playwright/test';
import type { GeoJSONSource, Map } from 'maplibre-gl';
import {
  captureMapLibreInstance,
  waitForMapToFinishRendering,
} from './map-page.helpers.ts';
import { mockMapWeatherData, openMap } from './map-page.setup.ts';

test.use({
  screenshot: 'off',
  trace: { mode: 'retain-on-failure', screenshots: false },
  serviceWorkers: 'block',
});
test.beforeEach(async ({ page }) => {
  await mockMapWeatherData(page);
});

test.describe('Temperature sprite success test cases', () => {
  for (const updateTiming of ['before', 'after'] as const) {
    test(`keeps the latest weather when it changes ${updateTiming} the sprite finishes loading`, async ({
      page,
    }) => {
      let finishDownload!: () => void;
      const download = new Promise<void>((resolve) => {
        finishDownload = resolve;
      });
      let imageRequests = 0;
      await page.route(
        '**/map/temperature-markers/sprite.png',
        async (route) => {
          imageRequests += 1;
          await download;
          await route.continue();
        },
      );

      await page.goto('/map', { waitUntil: 'domcontentloaded' });
      await expect(page.locator('.maplibregl-canvas')).toBeVisible();
      await expect.poll(() => imageRequests).toBe(1);
      await captureMapLibreInstance(page);
      await page.evaluate(() =>
        globalThis.__mapPageE2EMap?.jumpTo({ center: [-0.9, 54.35], zoom: 9 }),
      );
      await expect
        .poll(() =>
          page.evaluate(
            () =>
              globalThis.__mapPageE2EMap?.getSource(
                'national-park-boundaries',
              ) !== undefined,
          ),
        )
        .toBe(true);
      await expect
        .poll(() =>
          page.evaluate(
            () =>
              globalThis.__mapPageE2EMap?.getSource('weather-points') !==
              undefined,
          ),
        )
        .toBe(true);

      // Navigation and boundary display remain usable while the pin downloads.
      await page.getByRole('button', { name: 'Zoom in', exact: true }).click();
      await expect
        .poll(() => page.evaluate(() => globalThis.__mapPageE2EMap?.getZoom()))
        .toBe(10);

      if (updateTiming === 'after') {
        finishDownload();
        await waitForMapToFinishRendering(page);
      }

      await page.evaluate(async () => {
        const source =
          globalThis.__mapPageE2EMap!.getSource<GeoJSONSource>(
            'weather-points',
          )!;

        const data = source.serialize().data;

        if (typeof data === 'string' || data.type !== 'FeatureCollection') {
          throw new Error(
            'Expected weather points to be a GeoJSON feature collection',
          );
        }

        const updatedData = {
          ...data,
          features: data.features.map((feature) => ({
            ...feature,
            properties: {
              ...feature.properties,
              temperatureLabel: '30°C',
            },
          })),
        };
        // setData can wait for sprite loading, so let the browser continue it.
        void source.setData(updatedData);
      });

      finishDownload();
      await waitForMapToFinishRendering(page);
      await expect
        .poll(() =>
          page.evaluate(() => {
            const points = globalThis.__mapPageE2EMap!.queryRenderedFeatures({
              layers: ['weather-points-local-label'],
            });
            return (
              points.length > 0 &&
              points.every(
                ({ properties }) => properties.temperatureLabel === '30°C',
              )
            );
          }),
        )
        .toBe(true);
      expect(imageRequests).toBe(1);
    });
  }

  test('cancels a pending sprite on navigation and loads an independent sprite on return', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    let finishDownload!: () => void;
    const download = new Promise<void>((resolve) => {
      finishDownload = resolve;
    });
    let imageRequests = 0;

    let cancelledRequests = 0;
    page.on('requestfailed', (request) => {
      if (request.url().endsWith('/map/temperature-markers/sprite.png')) {
        cancelledRequests += 1;
      }
    });
    await page.route('**/map/temperature-markers/sprite.png', async (route) => {
      imageRequests += 1;
      if (imageRequests === 1) {
        await download;
      }
      await route.continue();
    });

    await page.goto('/map', { waitUntil: 'domcontentloaded' });
    await expect.poll(() => imageRequests).toBe(1);
    await page
      .getByRole('link', { name: 'National Parks', exact: true })
      .click();
    await expect(page.locator('.maplibregl-canvas')).toHaveCount(0);
    finishDownload();
    await expect.poll(() => cancelledRequests).toBe(1);

    await page.getByRole('link', { name: 'Map', exact: true }).click();
    await expect.poll(() => imageRequests).toBe(2);
    await captureMapLibreInstance(page);
    await page.evaluate(() =>
      globalThis.__mapPageE2EMap?.jumpTo({ center: [-0.9, 54.35], zoom: 9 }),
    );
    await waitForMapToFinishRendering(page);
    await expect
      .poll(() =>
        page.evaluate(
          () =>
            globalThis.__mapPageE2EMap!.queryRenderedFeatures({
              layers: ['weather-points-local-label'],
            }).length,
        ),
      )
      .toBeGreaterThan(0);
    expect(pageErrors).toEqual([]);
  });

  test.describe('High-DPI display', () => {
    test.use({ deviceScaleFactor: 2 });

    test('loads the retina sprite at the same logical pin size', async ({
      page,
    }) => {
      const requestedAssets: string[] = [];
      page.on('request', (request) => {
        if (request.url().includes('/map/temperature-markers/')) {
          requestedAssets.push(new URL(request.url()).pathname);
        }
      });
      await openMap(page, 'detail');
      const marker = await page.evaluate(() => {
        const map = globalThis.__mapPageE2EMap as unknown as Map;

        const image = map.getImage('temperatures:pin')!;
        return {
          width: image.data.width / image.pixelRatio,
          height: image.data.height / image.pixelRatio,
        };
      });
      expect(marker).toEqual({ width: 64, height: 80 });
      expect(requestedAssets.sort()).toEqual([
        '/map/temperature-markers/sprite@2x.json',
        '/map/temperature-markers/sprite@2x.png',
      ]);
    });
  });
});

test.describe('Temperature sprite failure test cases', () => {
  test('keeps the map usable after a sprite failure and recovers when the map is reopened', async ({
    page,
  }) => {
    const pageErrors: string[] = [];

    const loggedErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') {
        loggedErrors.push(message.text());
      }
    });
    await page.route('**/map/temperature-markers/sprite.png', (route) =>
      route.fulfill({ status: 503, body: 'Unavailable' }),
    );
    await openMap(page, 'detail');
    await expect(
      page.getByRole('button', { name: 'Zoom in', exact: true }),
    ).toBeEnabled();
    await expect
      .poll(() =>
        loggedErrors.some((message) =>
          message.includes('Unable to render the map'),
        ),
      )
      .toBe(true);
    expect(
      await page.evaluate(() => {
        const map = globalThis.__mapPageE2EMap as unknown as Map;
        return map.hasImage('temperatures:pin');
      }),
    ).toBe(false);

    await page.unroute('**/map/temperature-markers/sprite.png');
    await page.evaluate(() =>
      globalThis.__mapPageE2EMap?.jumpTo({ center: [-0.9, 54.35], zoom: 9 }),
    );
    await waitForMapToFinishRendering(page);
    expect(
      await page.evaluate(() => {
        const map = globalThis.__mapPageE2EMap as unknown as Map;

        return map.hasImage('temperatures:pin');
      }),
    ).toBe(false);

    await page
      .getByRole('link', { name: 'National Parks', exact: true })
      .click();
    await page.getByRole('link', { name: 'Map', exact: true }).click();
    await captureMapLibreInstance(page);
    await waitForMapToFinishRendering(page);
    expect(
      await page.evaluate(() => {
        const map = globalThis.__mapPageE2EMap as unknown as Map;
        return map.hasImage('temperatures:pin');
      }),
    ).toBe(true);
    expect(pageErrors).toEqual([]);
  });
});
