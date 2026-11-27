import { expect, test } from '@playwright/test';
import { waitForMapZoom } from './map-page.helpers.ts';
import { mockMapWeatherData, openMapFromNavigation } from './map-page.setup.ts';

test.use({
  trace: 'off',
  geolocation: { latitude: 51.507351, longitude: -0.127758 },
  permissions: ['geolocation'],
  serviceWorkers: 'block',
});
test.beforeEach(async ({ page }) => {
  await mockMapWeatherData(page);
});

test.describe('Basic controls', () => {
  test('zooms in and out, then drags the map to explore another area', async ({
    page,
  }) => {
    await openMapFromNavigation(page);

    const initialZoom = await page.evaluate(() =>
      globalThis.__mapPageE2EMap!.getZoom(),
    );

    await page.getByRole('button', { name: 'Zoom in', exact: true }).click();
    await waitForMapZoom(page, initialZoom + 1);
    await page.getByRole('button', { name: 'Zoom out', exact: true }).click();
    await waitForMapZoom(page, initialZoom);

    const canvas = page.locator('.maplibregl-canvas');

    const bounds = await canvas.boundingBox();

    if (bounds === null) throw new Error('The map canvas is not visible');

    const initialLongitude = await page.evaluate(
      () => globalThis.__mapPageE2EMap!.getCenter().lng,
    );

    const startX = bounds.x + bounds.width / 2;

    const startY = bounds.y + bounds.height / 2;

    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(startX + 200, startY, { steps: 15 });
    await page.mouse.up();

    await expect
      .poll(() =>
        page.evaluate(() => globalThis.__mapPageE2EMap!.getCenter().lng),
      )
      .toBeLessThan(initialLongitude - 0.1);
  });
});
