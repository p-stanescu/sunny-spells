import { test } from '@playwright/test';
import { expect, geowright } from 'geowright';
import { nationalParks } from '../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';
import { mockMapWeatherData } from './test-helpers/mockMapWeatherData.ts';

test.use({ hasTouch: true });

test.beforeEach(async ({ page }) => {
  await mockMapWeatherData(page);
  await page.goto('/map');
});

test.describe('National park boundaries', () => {
  test('shows national park boundaries across the UK when the map first opens', async ({
    page,
  }) => {
    const map = geowright(page, { failureScreenshots: false });

    for (const { id } of Object.values(nationalParks)) {
      await expect(map).toHaveFeature({
        layer: 'national-park-boundaries-fill',
        where: { id },
      });
      await expect(map).toHaveFeature({
        layer: 'national-park-boundaries-outline',
        where: { id },
      });
    }
  });

  test('lets the user view a park boundary and read its name after zooming in', async ({
    page,
  }) => {
    const map = geowright(page, { failureScreenshots: false });

    const { northYorkMoors } = nationalParks;

    const { lon, lat } = northYorkMoors.points[0].coordinate;

    const parkLocation = { lng: lon, lat };

    for (let zoomStep = 0; zoomStep < 4; zoomStep += 1) {
      await map.doubleTapAt(parkLocation);
    }

    await expect(map).toHaveFeature({
      layer: 'national-park-boundaries-outline',
      where: { id: northYorkMoors.id },
    });
    await expect(map).toHaveFeature({
      layer: 'national-park-boundaries-label',
      where: { id: northYorkMoors.id, label: /^North York\s+Moors$/ },
    });
  });
});
