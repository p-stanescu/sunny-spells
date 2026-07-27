import { expect, test } from '@playwright/test';

import {
  mapBoundaryCacheResponse,
  mapBoundaryData,
} from './map-page.fixture.ts';
import {
  captureMapLibreInstance,
  readMapState,
  waitForMapToFinishRendering,
  waitForMapZoom,
} from './map-page.helpers.ts';

const EXPECTED_CENTER = {
  lng: -3.2,
  lat: 55.2,
};

test.beforeEach(async ({ page }) => {
  await page.route('**/dev/weather-cache', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mapBoundaryCacheResponse),
    });
  });

  await page.goto('/map');

  await expect(
    page.getByLabel('Interactive map of UK national parks'),
  ).toBeVisible();

  await captureMapLibreInstance(page);
  await waitForMapToFinishRendering(page);
});

test('renders only the North York Moors boundary with its intended polygon styling', async ({
  page,
}) => {
  const mapState = await readMapState(page);

  await expect(
    page.getByText('Loading national park boundaries…', {
      exact: true,
    }),
  ).toBeHidden();

  const boundarySource = mapState.sources['national-park-boundaries'];

  const fillLayer = mapState.layers.find(
    ({ id }) => id === 'national-park-boundaries-fill',
  );

  const outlineLayer = mapState.layers.find(
    ({ id }) => id === 'national-park-boundaries-outline',
  );

  expect(boundarySource).toMatchObject({
    type: 'geojson',
  });
  expect(mapState.boundaryFeatures).toHaveLength(1);

  const boundaryFeature = mapState.boundaryFeatures[0];

  if (boundaryFeature === undefined) {
    throw new Error('The North York Moors boundary feature is unavailable');
  }

  expect(boundaryFeature.properties).toEqual({
    id: 'north-york-moors',
    name: 'North York Moors',
  });
  expect(boundaryFeature.geometry).toEqual(mapBoundaryData.boundary);
  expect(mapState.renderedBoundaryFeatures.length).toBeGreaterThan(0);
  expect(fillLayer).toMatchObject({
    type: 'fill',
    paint: {
      'fill-color': '#6f8f63',
      'fill-opacity': 0.18,
    },
  });
  expect(outlineLayer).toMatchObject({
    type: 'line',
    layout: {
      'line-cap': 'round',
      'line-join': 'round',
    },
    paint: {
      'line-color': '#1f5f2a',
      'line-opacity': 1,
      'line-width': ['interpolate', ['linear'], ['zoom'], 5, 3, 10, 5],
    },
  });
});

test('opens the map route in the intended UK overview', async ({ page }) => {
  await expect(page).toHaveURL(/\/map$/);
  await expect(
    page.getByRole('link', { name: 'Map', exact: true }),
  ).toHaveAttribute('aria-current', 'page');

  const mapContainer = page.getByLabel('Interactive map of UK national parks');

  const mapCanvas = mapContainer.locator('.maplibregl-canvas');

  const containerBounds = await mapContainer.boundingBox();

  const canvasBounds = await mapCanvas.boundingBox();

  const mapState = await readMapState(page);

  expect(containerBounds).not.toBeNull();
  expect(canvasBounds).toEqual(containerBounds);

  if (containerBounds === null) {
    throw new Error('The map container has no rendered bounds');
  }

  expect(containerBounds.width).toBe(1280);
  expect(containerBounds.height).toBe(756);
  expect(mapState.center.lng).toBeCloseTo(EXPECTED_CENTER.lng, 5);
  expect(mapState.center.lat).toBeCloseTo(EXPECTED_CENTER.lat, 5);
  expect(mapState.zoom).toBeCloseTo(6, 5);
  expect(mapState.bearing).toBe(0);
  expect(mapState.pitch).toBe(0);
  expect(mapState.styleLoaded).toBe(true);
  expect(mapState.tilesLoaded).toBe(true);

  await expect(
    mapContainer.getByRole('button', { name: 'Zoom in' }),
  ).toBeVisible();
  await expect(
    mapContainer.getByRole('button', { name: 'Zoom out' }),
  ).toBeVisible();
  await expect(
    mapContainer.getByRole('button', { name: /compass/i }),
  ).toHaveCount(0);
});

test('keeps town, city, and capital names large, legible, and collision-aware', async ({
  page,
}) => {
  const initialMapState = await readMapState(page);

  const townLayer = initialMapState.layers.find(
    ({ id }) => id === 'label_town',
  );

  const cityLayer = initialMapState.layers.find(
    ({ id }) => id === 'label_city',
  );

  const capitalLayer = initialMapState.layers.find(
    ({ id }) => id === 'label_city_capital',
  );

  expect(townLayer).toMatchObject({
    minzoom: 8,
    layout: {
      'text-size': ['interpolate', ['linear'], ['zoom'], 8, 26, 12, 31, 16, 36],
      'text-allow-overlap': false,
      'text-ignore-placement': false,
    },
  });
  expect(cityLayer).toMatchObject({
    minzoom: 5,
    layout: {
      'text-size': ['interpolate', ['linear'], ['zoom'], 5, 29, 9, 34, 14, 41],
      'text-allow-overlap': false,
      'text-ignore-placement': false,
    },
  });
  expect(capitalLayer).toMatchObject({
    minzoom: 5,
    layout: {
      'text-size': ['interpolate', ['linear'], ['zoom'], 5, 31, 9, 36, 14, 43],
      'text-allow-overlap': false,
      'text-ignore-placement': false,
    },
  });

  expect(initialMapState.renderedCityFeatures.length).toBeGreaterThan(0);
  expectFeaturesToHaveNames(initialMapState.renderedCityFeatures);

  const zoomInButton = page
    .getByLabel('Interactive map of UK national parks')
    .getByRole('button', { name: 'Zoom in' });

  await zoomInButton.click();
  await waitForMapZoom(page, 7);
  await zoomInButton.click();
  await waitForMapZoom(page, 8);

  const zoomedMapState = await readMapState(page);

  expect(zoomedMapState.renderedTownFeatures.length).toBeGreaterThan(0);
  expectFeaturesToHaveNames(zoomedMapState.renderedTownFeatures);
});

test('matches the current readable map presentation', async ({ page }) => {
  await expect(
    page.getByLabel('Interactive map of UK national parks'),
  ).toHaveScreenshot('uk-map.png', {
    caret: 'hide',
  });
});

function expectFeaturesToHaveNames(
  features: ReadonlyArray<{ properties: Record<string, unknown> }>,
): void {
  features.forEach(({ properties }) => {
    expect(properties.name).toEqual(expect.any(String));
    expect(properties.name).not.toBe('');
  });
}
