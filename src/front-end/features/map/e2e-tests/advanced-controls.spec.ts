import { expect, test } from '@playwright/test';
import { waitForMapCenter } from './map-page.helpers.ts';
import { mockMapWeatherData, openMapFromNavigation } from './map-page.setup.ts';

const userLocation = { latitude: 51.507351, longitude: -0.127758 };

test.use({
  trace: 'off',
  geolocation: userLocation,
  permissions: ['geolocation'],
  serviceWorkers: 'block',
});
test.beforeEach(async ({ page }) => {
  await mockMapWeatherData(page);
});

test.describe('Advanced controls', () => {
  test('finds the user location, then resets to the UK overview', async ({
    page,
  }) => {
    await openMapFromNavigation(page);

    await page
      .getByRole('button', { name: 'Find my location', exact: true })
      .click();
    await waitForMapCenter(page, {
      lng: userLocation.longitude,
      lat: userLocation.latitude,
    });
    await expect(page.locator('.maplibregl-user-location-dot')).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => globalThis.__mapPageE2EMap!.isMoving()))
      .toBe(false);

    const locationZoom = await page.evaluate(() =>
      globalThis.__mapPageE2EMap!.getZoom(),
    );

    await page
      .getByRole('button', { name: 'Reset map to default view', exact: true })
      .click();

    await expect
      .poll(
        () =>
          page.evaluate(() => {
            const map = globalThis.__mapPageE2EMap!;
            return {
              overviewIsVisible:
                map.getBounds().contains([-8, 50]) &&
                map.getBounds().contains([1, 60]),
              cameraIsMoving: map.isMoving(),
            };
          }),
        { timeout: 15_000 },
      )
      .toEqual({ overviewIsVisible: true, cameraIsMoving: false });
    expect(
      await page.evaluate(() => globalThis.__mapPageE2EMap!.getZoom()),
    ).toBeLessThan(locationZoom);
  });
});
