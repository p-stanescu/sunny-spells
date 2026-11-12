import { expect, test } from '@playwright/test';
import {
  captureMapLibreInstance,
  waitForMapToFinishRendering,
} from './map-page.helpers.ts';
import { mockMapWeatherData } from './map-page.setup.ts';

test.use({ serviceWorkers: 'block' });

test('keeps boundaries and navigation usable while the temperature pin downloads', async ({
  page,
}) => {
  await mockMapWeatherData(page);
  let finishImageDownload!: () => void;
  const imageDownload = new Promise<void>((resolve) => {
    finishImageDownload = resolve;
  });
  let imageRequestCount = 0;

  await page.route('**/temperature-location.webp*', async (route) => {
    const isAssetModule = new URL(route.request().url()).searchParams.has(
      'import',
    );

    // Vite imports the image URL as a module before requesting the image itself.
    if (isAssetModule === false) {
      imageRequestCount += 1;
      await imageDownload;
    }

    await route.continue();
  });

  await page.goto('/map', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.maplibregl-canvas')).toBeVisible();
  await captureMapLibreInstance(page);
  await page.evaluate(() =>
    globalThis.__mapPageE2EMap?.jumpTo({ center: [-0.9, 54.35], zoom: 9 }),
  );

  await expect
    .poll(() =>
      page.evaluate(
        () =>
          globalThis.__mapPageE2EMap?.getSource('national-park-boundaries') !==
          undefined,
      ),
    )
    .toBe(true);

  await expect.poll(() => imageRequestCount).toBe(1);
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          globalThis.__mapPageE2EMap?.getSource('weather-points') !== undefined,
      ),
    )
    .toBe(true);

  await page.getByRole('button', { name: 'Zoom in', exact: true }).click();
  await expect
    .poll(() => page.evaluate(() => globalThis.__mapPageE2EMap?.getZoom()))
    .toBe(10);

  finishImageDownload();
  await waitForMapToFinishRendering(page);

  await expect
    .poll(() =>
      page.evaluate(
        () =>
          globalThis.__mapPageE2EMap?.queryRenderedFeatures({
            layers: ['weather-points-local-label'],
          }).length,
      ),
    )
    .toBeGreaterThan(0);
});
