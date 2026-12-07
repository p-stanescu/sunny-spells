import { test } from '@playwright/test';
import { expect, geowright } from 'geowright';
import { nationalParks } from '../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';
import { mockMapWeatherData } from './test-helpers/mockMapWeatherData.ts';

const userLocation = { latitude: 51.507351, longitude: -0.127758 };

test.use({
  hasTouch: true,
  geolocation: userLocation,
  permissions: ['geolocation'],
});

test.describe('Advanced controls', () => {
  test('lets the user find their location, then reset to the UK overview', async ({
    page,
  }) => {
    await mockMapWeatherData(page);
    await page.goto('/map');

    const map = geowright(page, { failureScreenshots: false });

    const expectedUserLocation = {
      lng: userLocation.longitude,
      lat: userLocation.latitude,
    };

    await map.waitForIdle();
    const { zoom: initialZoom } = await map.viewState();

    await page.getByRole('button', { name: 'Find my location' }).tap();
    await expect(page.locator('.maplibregl-user-location-dot')).toBeVisible();

    // The flight from the UK overview can exceed the view assertion's timeout.
    await map.waitForIdle();
    await expect(map).toHaveView({ center: expectedUserLocation });

    const { zoom: actualLocationZoom } = await map.viewState();

    expect(actualLocationZoom).toBeGreaterThan(initialZoom);

    await page.getByRole('button', { name: 'Reset map to default view' }).tap();
    await map.waitForIdle();

    await expect(map).toHaveFeature({
      layer: 'national-park-boundaries-outline',
      where: { id: nationalParks.cairngorms.id },
    });
    await expect(map).toHaveFeature({
      layer: 'national-park-boundaries-outline',
      where: { id: nationalParks.dartmoor.id },
    });
  });
});
