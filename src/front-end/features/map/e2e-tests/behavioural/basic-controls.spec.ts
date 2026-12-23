import { test } from '@playwright/test';
import { expect, geowright } from 'geowright';
import { mockMapWeatherData } from '../test-helpers/mockMapWeatherData.ts';

test.use({ hasTouch: true });

test.beforeEach(async ({ page }) => {
  await mockMapWeatherData(page);
  await page.goto('/map');
});

test.describe('Basic controls', () => {
  test('lets the user zoom in and return to the original zoom using the buttons', async ({
    page,
  }) => {
    const map = geowright(page, { failureScreenshots: false });

    await map.waitForIdle();
    const { zoom: initialZoom } = await map.viewState();

    await page.getByRole('button', { name: 'Zoom in', exact: true }).tap();
    await expect(map).toHaveView({ zoom: initialZoom + 1 });

    await page.getByRole('button', { name: 'Zoom out', exact: true }).tap();
    await expect(map).toHaveView({ zoom: initialZoom });
  });

  test('lets the user swipe the map with a finger to explore another area', async ({
    page,
  }) => {
    const map = geowright(page, { failureScreenshots: false });

    await map.waitForIdle();
    const { center: initialMapCenter } = await map.viewState();

    const swipeDestination = {
      lng: initialMapCenter.lng + 5,
      lat: initialMapCenter.lat,
    };

    await map.touchDragAt(initialMapCenter, swipeDestination);
    await map.waitForIdle();

    const { center: actualMapCenter } = await map.viewState();

    expect(actualMapCenter.lng).toBeLessThan(initialMapCenter.lng);
  });
});
