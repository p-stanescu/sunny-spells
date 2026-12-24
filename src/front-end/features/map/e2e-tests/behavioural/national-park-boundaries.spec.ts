import { test } from '@playwright/test';
import { expect, geowright } from 'geowright';
import { nationalParks } from '../../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';
import { mockMapWeatherData } from '../test-helpers/mockMapWeatherData.ts';
import { zoomToPark } from '../test-helpers/zoomToPark.ts';

test.beforeEach(async ({ page }) => {
  await mockMapWeatherData(page);
  await page.goto('/map');
});

test.describe('National park boundaries', () => {
  test('shows national park boundaries across the UK when the map first opens', async ({
    page,
  }) => {
    const map = geowright(page, { failureScreenshots: false });

    const parks = Object.values(nationalParks);

    const boundaryLayers = [
      'national-park-boundaries-fill',
      'national-park-boundaries-outline',
    ];

    for (const { id } of parks) {
      for (const layer of boundaryLayers) {
        await expect(map).toHaveFeature({ layer, where: { id } });
      }
    }
  });

  test('lets the user view a park boundary and read its name after zooming in', async ({
    page,
  }) => {
    const map = geowright(page, { failureScreenshots: false });

    const { id, points } = nationalParks.northYorkMoors;

    await zoomToPark(map, points[0].coordinate);

    await expect(map).toHaveFeature({
      layer: 'national-park-boundaries-outline',
      where: { id },
    });
    await expect(map).toHaveFeature({
      layer: 'national-park-boundaries-label',
      where: { id, label: /^North York\s+Moors$/ },
    });
  });
});
