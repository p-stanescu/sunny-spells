import { expect, test } from '@playwright/test';
import { captureMapLibreInstance } from './test-helpers/captureMapLibreInstance.ts';
import { mockMapWeatherData } from '../test-helpers/mockMapWeatherData.ts';
import { openMap } from './test-helpers/openMap.ts';
import { readMapState } from './test-helpers/readMapState.ts';
import { waitForMapToFinishRendering } from './test-helpers/waitForMapToFinishRendering.ts';

test.use({
  geolocation: { latitude: 51.507351, longitude: -0.127758 },
  permissions: ['geolocation'],
});
test.beforeEach(async ({ page }) => {
  await mockMapWeatherData(page);
});

test.describe('Map overview layout', () => {
  test.beforeEach(async ({ page }) => {
    await openMap(page, 'overview');
  });

  test('fills the viewport behind the floating navigation', async ({
    page,
  }) => {
    const mapContainer = page.getByLabel(
      'Interactive map of UK national parks',
    );

    const mapCanvas = mapContainer.locator('.maplibregl-canvas');

    const containerBounds = await mapContainer.boundingBox();

    const canvasBounds = await mapCanvas.boundingBox();

    expect(containerBounds).not.toBeNull();
    expect(canvasBounds).not.toBeNull();

    if (containerBounds === null || canvasBounds === null) {
      throw new Error('The map container or canvas has no rendered bounds');
    }

    expect(canvasBounds.x).toBe(containerBounds.x);
    expect(canvasBounds.y).toBe(containerBounds.y);
    expect(Math.abs(canvasBounds.width - containerBounds.width)).toBeLessThan(
      1,
    );
    expect(Math.abs(canvasBounds.height - containerBounds.height)).toBeLessThan(
      1,
    );

    const navigationBounds = await page
      .getByRole('navigation', { name: 'Primary navigation' })
      .boundingBox();

    if (navigationBounds === null) {
      throw new Error('Navigation has no rendered bounds');
    }

    expect(containerBounds.width).toBe(1280);
    expect(containerBounds.height).toBe(900);
    expect(containerBounds.y + containerBounds.height).toBeGreaterThan(
      navigationBounds.y + navigationBounds.height,
    );
  });

  for (const width of [320, 430]) {
    test(`fits Britain and Ireland in the mobile overview at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 932 });
      await page.reload();
      await captureMapLibreInstance(page);
      await waitForMapToFinishRendering(page);
      const initialZoom = (await readMapState(page)).zoom;
      await page
        .getByRole('button', { name: 'Reset map to default view' })
        .click();
      await expect
        .poll(async () =>
          page.evaluate(() => {
            const map = globalThis.__mapPageE2EMap;
            if (!map) return false;
            const corners: [number, number][] = [
              [-11, 49.8],
              [2, 61],
            ];
            return corners.every((corner) => {
              const point = map.project(corner);
              return (
                point.x >= 20 &&
                point.x <= innerWidth - 20 &&
                point.y >= 20 &&
                point.y <= innerHeight - 100
              );
            });
          }),
        )
        .toBe(true);
      expect((await readMapState(page)).zoom).toBeLessThan(initialZoom);
    });
  }
});

test.describe('Map page success test cases: controls', () => {
  test.beforeEach(async ({ page }) => {
    await openMap(page, 'detail');
  });
  test('renders compact controls with the reset button above location and zoom', async ({
    page,
  }) => {
    const mapContainer = page.getByLabel(
      'Interactive map of UK national parks',
    );

    const resetMapViewButton = mapContainer.getByRole('button', {
      name: 'Reset map to default view',
    });

    const geolocationButton = mapContainer.getByRole('button', {
      name: 'Find my location',
    });

    const zoomInButton = mapContainer.getByRole('button', { name: 'Zoom in' });

    const zoomOutButton = mapContainer.getByRole('button', {
      name: 'Zoom out',
    });

    await expect(resetMapViewButton).toHaveCSS('width', '44px');
    await expect(resetMapViewButton).toHaveCSS('height', '44px');
    await expect(geolocationButton).toBeEnabled();
    await expect(geolocationButton).toHaveCSS('width', '44px');
    await expect(geolocationButton).toHaveCSS('height', '44px');
    await expect(zoomInButton).toHaveCSS('width', '44px');
    await expect(zoomInButton).toHaveCSS('height', '44px');
    await expect(zoomOutButton).toHaveCSS('width', '44px');
    await expect(zoomOutButton).toHaveCSS('height', '44px');

    await expect(zoomInButton.locator('.maplibregl-ctrl-icon')).toHaveCSS(
      'background-size',
      '44px 44px',
    );

    await expect(zoomOutButton.locator('.maplibregl-ctrl-icon')).toHaveCSS(
      'background-size',
      '44px 44px',
    );
    const resetIcon = resetMapViewButton.locator(
      '.maplibregl-ctrl-reset-view-icon',
    );

    await expect(resetIcon).toHaveCSS('width', '20px');
    await expect(resetIcon).toHaveCSS('height', '20px');
    await expect(resetIcon).toHaveCSS('mask-size', 'contain');
    await expect(resetIcon).toHaveCSS('background-color', 'rgb(51, 51, 51)');

    const resetMapViewBounds = await resetMapViewButton.boundingBox();

    const geolocationBounds = await geolocationButton.boundingBox();

    const zoomInBounds = await zoomInButton.boundingBox();

    if (
      resetMapViewBounds === null ||
      geolocationBounds === null ||
      zoomInBounds === null
    ) {
      throw new Error('The map control bounds are unavailable');
    }

    expect(resetMapViewBounds.y).toBeLessThan(geolocationBounds.y);
    expect(geolocationBounds.y).toBeLessThan(zoomInBounds.y);
  });
});
