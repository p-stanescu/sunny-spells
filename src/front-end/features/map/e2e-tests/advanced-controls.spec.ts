import { expect, test, type Page } from '@playwright/test';
import { waitForMapCenter } from './map-page.helpers.ts';
import { mockMapWeatherData, openMapFromNavigation } from './map-page.setup.ts';

async function isMapAtUkOverview(page: Page): Promise<boolean> {
  const actualOverviewIsVisible = await page.evaluate(() => {
    const map = globalThis.__mapPageE2EMap!;

    const visibleBounds = map.getBounds();

    const overviewIsVisible =
      visibleBounds.contains([-8, 50]) && visibleBounds.contains([1, 60]);

    const cameraIsStationary = map.isMoving() === false;

    const mapIsAtUkOverview = overviewIsVisible && cameraIsStationary;

    return mapIsAtUkOverview;
  });

  return actualOverviewIsVisible;
}

const userLocation = { latitude: 51.507351, longitude: -0.127758 };

test.use({
  geolocation: userLocation,
  permissions: ['geolocation'],
});
test.beforeEach(async ({ page }) => {
  await mockMapWeatherData(page);
});

test.describe('Advanced controls', () => {
  test('lets the user find their location, then reset to the UK overview', async ({
    page,
  }) => {
    const expectedUserLocation = {
      lng: userLocation.longitude,
      lat: userLocation.latitude,
    };

    await openMapFromNavigation(page);

    const initialZoom = await page.evaluate(() =>
      globalThis.__mapPageE2EMap!.getZoom(),
    );

    const findMyLocationButton = page.getByRole('button', {
      name: 'Find my location',
      exact: true,
    });

    await findMyLocationButton.click();
    await waitForMapCenter(page, expectedUserLocation);
    await expect(page.locator('.maplibregl-user-location-dot')).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => globalThis.__mapPageE2EMap!.isMoving()))
      .toBe(false);

    const actualLocationZoom = await page.evaluate(() =>
      globalThis.__mapPageE2EMap!.getZoom(),
    );

    expect(actualLocationZoom).toBeGreaterThan(initialZoom);

    const resetMapViewButton = page.getByRole('button', {
      name: 'Reset map to default view',
      exact: true,
    });

    await resetMapViewButton.click();

    await expect
      .poll(() => isMapAtUkOverview(page), { timeout: 15_000 })
      .toBe(true);
  });
});
