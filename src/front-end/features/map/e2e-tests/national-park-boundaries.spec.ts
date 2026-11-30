import { expect, test, type Page } from '@playwright/test';
import { nationalParks } from '../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';
import { readRenderedParkIds } from './test-helpers/readRenderedParkIds.ts';
import { mockMapWeatherData } from './test-helpers/mockMapWeatherData.ts';
import { openMapFromNavigation } from './test-helpers/openMapFromNavigation.ts';
import { zoomIntoNorthYorkMoors } from './test-helpers/zoomIntoNorthYorkMoors.ts';

async function readRenderedParkNames(
  page: Page,
): Promise<(string | undefined)[] | undefined> {
  const actualParkNames = await page.evaluate(() => {
    const renderedLabels = globalThis.__mapPageE2EMap?.queryRenderedFeatures({
      layers: ['national-park-boundaries-label'],
    });

    const parkNames = renderedLabels?.flatMap(({ layer }) => {
      if (layer.type === 'symbol') {
        const parkName = layer.layout?.['text-field']
          ?.toString()
          .replace(/\s+/g, ' ');

        return [parkName];
      }

      return [];
    });

    return parkNames;
  });

  return actualParkNames;
}

test.use({
  geolocation: { latitude: 51.507351, longitude: -0.127758 },
  permissions: ['geolocation'],
});
test.beforeEach(async ({ page }) => {
  await mockMapWeatherData(page);
});

test.describe('National park boundaries', () => {
  const { northYorkMoors } = nationalParks;

  test.describe('success test cases', () => {
    test('shows national park boundaries across the UK when the map first opens', async ({
      page,
    }) => {
      const expectedParkIds = Object.values(nationalParks).map(({ id }) => id);

      const boundaryLayerIds = [
        'national-park-boundaries-fill',
        'national-park-boundaries-outline',
      ];

      await openMapFromNavigation(page);

      for (const layerId of boundaryLayerIds) {
        await expect
          .poll(() => readRenderedParkIds(page, layerId))
          .toEqual(expect.arrayContaining(expectedParkIds));
      }
    });

    test('lets the user view a park boundary and read its name after zooming in', async ({
      page,
    }) => {
      await openMapFromNavigation(page);
      await zoomIntoNorthYorkMoors(page);

      await expect
        .poll(() =>
          readRenderedParkIds(page, 'national-park-boundaries-outline'),
        )
        .toContain(northYorkMoors.id);
      await expect
        .poll(() => readRenderedParkNames(page))
        .toContain(northYorkMoors.name);
    });
  });
});
