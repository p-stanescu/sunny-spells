import { expect, test } from '@playwright/test';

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
  await page.goto('/map');

  await expect(
    page.getByLabel('Interactive map of UK national parks'),
  ).toBeVisible();

  await captureMapLibreInstance(page);
  await waitForMapToFinishRendering(page);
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
