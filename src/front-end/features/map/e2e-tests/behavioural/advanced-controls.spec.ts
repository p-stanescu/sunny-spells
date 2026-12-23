import { test } from '@playwright/test';
import { expect, geowright } from 'geowright';
import { nationalParks } from '../../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';
import { mockMapWeatherData } from '../test-helpers/mockMapWeatherData.ts';

const userLocation = { latitude: 51.507351, longitude: -0.127758 };

test.use({
  geolocation: userLocation,
  permissions: ['geolocation'],
});

test('lets the user find their location, then reset to the UK overview', async ({
  page,
}) => {
  await mockMapWeatherData(page);
  await page.goto('/map');

  const map = geowright(page, { failureScreenshots: false });
  await map.waitForIdle();
  const { center: initialCenter, zoom: initialZoom } = await map.viewState();

  await test.step('Find my location', async () => {
    await page.getByRole('button', { name: 'Find my location' }).tap();
    await expect(page.locator('.maplibregl-user-location-dot')).toBeVisible();

    // The flight from the UK overview can exceed the view assertion's timeout.
    await map.waitForIdle();
    await expect(map).toHaveView({
      center: { lng: userLocation.longitude, lat: userLocation.latitude },
    });
    expect((await map.viewState()).zoom).toBeGreaterThan(initialZoom);
  });

  await test.step('Reset the map to the UK overview', async () => {
    await page.getByRole('button', { name: 'Reset map to default view' }).tap();
    await map.waitForIdle();
    await expect(map).toHaveView({ center: initialCenter, zoom: initialZoom });

    for (const { id } of [nationalParks.cairngorms, nationalParks.dartmoor]) {
      await expect(map).toHaveFeature({
        layer: 'national-park-boundaries-outline',
        where: { id },
      });
    }
  });
});
