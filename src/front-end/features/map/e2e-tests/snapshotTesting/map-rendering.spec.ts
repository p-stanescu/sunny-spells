import { expect, test } from '@playwright/test';
import type { Feature, Point } from 'geojson';
import type { GeoJSONSource } from 'maplibre-gl';
import { waitForMapZoom } from '../test-helpers/waitForMapZoom.ts';
import { mockMapWeatherData } from '../test-helpers/mockMapWeatherData.ts';
import { openMap } from './test-helpers/openMap.ts';
import { readMapState } from './test-helpers/readMapState.ts';

test.beforeEach(async ({ page }) => {
  await mockMapWeatherData(page);
});

test.describe('Map appearance: marker placement', () => {
  test('keeps crowded markers and temperatures together as one visible marker', async ({
    page,
  }) => {
    await openMap(page, 'detail');

    await page.evaluate(() => {
      const map = globalThis.__mapPageE2EMap;

      const features: Feature<Point>[] = [10, 11].map((temperature) => ({
        type: 'Feature',
        properties: {
          populationRank: 0,
          temperatureLabel: `${temperature}°C`,
        },
        geometry: { type: 'Point', coordinates: [-3.2, 55.2] },
      }));
      map
        ?.getSource<GeoJSONSource>('weather-points')
        ?.setData({ type: 'FeatureCollection', features });
    });
    await expect
      .poll(async () => {
        const state = await readMapState(page);
        return new Set(
          state.renderedTemperatureFeatures.map(
            ({ properties }) => properties.temperatureLabel,
          ),
        ).size;
      })
      .toBe(1);
  });
});

test.describe('Map appearance: place labels', () => {
  test('renders city names initially and town names after zooming in', async ({
    page,
  }) => {
    await openMap(page, 'detail');

    const initialMapState = await readMapState(page);

    expectFeaturesToHaveNames(initialMapState.renderedCityFeatures);

    const zoomInButton = page
      .getByLabel('Interactive map of UK national parks')
      .getByRole('button', { name: 'Zoom in' });

    await zoomInButton.click();
    await waitForMapZoom(page, 7);
    await zoomInButton.click();
    await waitForMapZoom(page, 8);

    const zoomedMapState = await readMapState(page);

    expectFeaturesToHaveNames(zoomedMapState.renderedTownFeatures);
  });
});

function expectFeaturesToHaveNames(
  features: ReadonlyArray<{ properties: Record<string, unknown> }>,
): void {
  expect(features.length).toBeGreaterThan(0);

  features.forEach(({ properties }) => {
    expect(properties.name).toEqual(expect.stringMatching(/\S/));
  });
}

test.describe('Map appearance: high-DPI markers', () => {
  test.use({ deviceScaleFactor: 2 });

  test('loads the retina sprite at the same logical pin size', async ({
    page,
  }) => {
    const requestedAssets: string[] = [];
    page.on('request', (request) => {
      if (request.url().includes('/map/temperature-markers/')) {
        requestedAssets.push(new URL(request.url()).pathname);
      }
    });
    await openMap(page, 'detail');
    const marker = await page.evaluate(() => {
      const map = globalThis.__mapPageE2EMap!;

      const image = map.getImage('temperatures:pin')!;
      return {
        width: image.data.width / image.pixelRatio,
        height: image.data.height / image.pixelRatio,
      };
    });
    expect(marker).toEqual({ width: 64, height: 80 });
    expect(requestedAssets.sort()).toEqual([
      '/map/temperature-markers/sprite@2x.json',
      '/map/temperature-markers/sprite@2x.png',
    ]);
  });
});
