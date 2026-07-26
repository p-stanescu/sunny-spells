import { expect, test } from '@playwright/test';

import type { WeatherPointLayerTier } from '../../data-layer-presentation/weather-points/types/weatherPointPresentationTypes.ts';
import { mapWeatherCacheResponse, mapWeatherData } from './map-page.fixture.ts';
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

const WEATHER_LAYER_TIERS: ReadonlyArray<WeatherPointLayerTier> = [
  {
    circleLayerId: 'weather-points-broad-circle',
    labelLayerId: 'weather-points-broad-label',
    maxPopulationRank: 0,
    minZoom: 0,
    maxZoom: 6,
  },
  {
    circleLayerId: 'weather-points-regional-circle',
    labelLayerId: 'weather-points-regional-label',
    maxPopulationRank: 1,
    minZoom: 6,
    maxZoom: 7,
  },
  {
    circleLayerId: 'weather-points-park-circle',
    labelLayerId: 'weather-points-park-label',
    maxPopulationRank: 3,
    minZoom: 7,
    maxZoom: 8.5,
  },
  {
    circleLayerId: 'weather-points-local-circle',
    labelLayerId: 'weather-points-local-label',
    maxPopulationRank: 99,
    minZoom: 8.5,
    maxZoom: 24,
  },
];

test.beforeEach(async ({ page }) => {
  await page.route('**/dev/weather-cache', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mapWeatherCacheResponse),
    });
  });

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

test('renders only the North York Moors boundary with its intended polygon styling', async ({
  page,
}) => {
  const mapState = await readMapState(page);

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

  expect(boundaryFeature.properties).toMatchObject({
    id: 'north-york-moors',
    name: 'North York Moors',
  });

  const northYorkMoors = mapWeatherData.nationalParks.northYorkMoors;

  if (northYorkMoors === undefined) {
    throw new Error('The North York Moors weather fixture is unavailable');
  }

  expect(boundaryFeature.geometry).toEqual(northYorkMoors.boundary);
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

test('renders every weather point with the correctly rounded temperature label', async ({
  page,
}) => {
  const mapState = await readMapState(page);

  const expectedWeatherPoints = Object.values(
    mapWeatherData.nationalParks,
  ).flatMap((park) =>
    park.points.map((point) => {
      const temperature = Math.round(point.weather.temperature.value);

      return {
        id: point.id,
        name: point.name,
        parkName: park.name,
        populationRank: point.populationRank,
        temperature,
        temperatureLabel: `${temperature}°C`,
      };
    }),
  );

  const actualWeatherPoints = mapState.weatherFeatures
    .map(({ properties }) => properties)
    .sort(compareFeaturesById);

  expect(actualWeatherPoints).toEqual(
    [...expectedWeatherPoints].sort(compareFeaturesById),
  );
});

test('uses readable, collision-aware temperature labels at every zoom tier', async ({
  page,
}) => {
  const mapState = await readMapState(page);

  WEATHER_LAYER_TIERS.forEach((expectedTier) => {
    const circleLayer = mapState.layers.find(
      ({ id }) => id === expectedTier.circleLayerId,
    );

    const labelLayer = mapState.layers.find(
      ({ id }) => id === expectedTier.labelLayerId,
    );

    const expectedFilter = [
      '<=',
      ['get', 'populationRank'],
      expectedTier.maxPopulationRank,
    ];

    expect(circleLayer).toMatchObject({
      type: 'circle',
      minzoom: expectedTier.minZoom,
      maxzoom: expectedTier.maxZoom,
      filter: expectedFilter,
      paint: {
        'circle-color': '#35a6c8',
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 5, 7, 10, 11],
        'circle-stroke-color': '#ffffff',
        'circle-stroke-width': [
          'interpolate',
          ['linear'],
          ['zoom'],
          5,
          3,
          10,
          4,
        ],
      },
    });
    expect(labelLayer).toMatchObject({
      type: 'symbol',
      minzoom: expectedTier.minZoom,
      maxzoom: expectedTier.maxZoom,
      filter: expectedFilter,
      layout: {
        'symbol-sort-key': ['get', 'populationRank'],
        'text-allow-overlap': false,
        'text-field': ['get', 'temperatureLabel'],
        'text-ignore-placement': false,
        'text-offset': [0.9, 0],
        'text-size': ['interpolate', ['linear'], ['zoom'], 5, 24, 10, 30],
      },
      paint: {
        'text-color': '#1f352d',
        'text-halo-blur': 2,
        'text-halo-color': '#ffffff',
        'text-halo-width': 8,
      },
    });
  });

  expect(mapState.renderedWeatherFeatures.length).toBeGreaterThan(0);
  mapState.renderedWeatherFeatures.forEach(({ properties }) => {
    expect(properties.temperatureLabel).toMatch(/^-?\d+°C$/);
  });
});

test('shows the intended weather-point detail as the user zooms in', async ({
  page,
}) => {
  const zoomInButton = page
    .getByLabel('Interactive map of UK national parks')
    .getByRole('button', { name: 'Zoom in' });

  expect(getRenderedWeatherLayerIds(await readMapState(page))).toEqual([
    'weather-points-regional-circle',
    'weather-points-regional-label',
  ]);

  await zoomInButton.click();
  await waitForMapZoom(page, 7);

  expect(getRenderedWeatherLayerIds(await readMapState(page))).toEqual([
    'weather-points-park-circle',
    'weather-points-park-label',
  ]);

  await zoomInButton.click();
  await waitForMapZoom(page, 8);
  await zoomInButton.click();
  await waitForMapZoom(page, 9);

  expect(getRenderedWeatherLayerIds(await readMapState(page))).toEqual([
    'weather-points-local-circle',
    'weather-points-local-label',
  ]);
});

test('keeps city and capital labels large, legible, and collision-aware', async ({
  page,
}) => {
  const mapState = await readMapState(page);

  const cityLayer = mapState.layers.find(({ id }) => id === 'label_city');

  const capitalLayer = mapState.layers.find(
    ({ id }) => id === 'label_city_capital',
  );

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
  expect(mapState.renderedCityFeatures.length).toBeGreaterThan(0);
  mapState.renderedCityFeatures.forEach(({ properties }) => {
    expect(properties.name).toEqual(expect.any(String));
    expect(properties.name).not.toBe('');
  });
});

test('matches the current readable map presentation', async ({ page }) => {
  await expect(
    page.getByLabel('Interactive map of UK national parks'),
  ).toHaveScreenshot('uk-national-parks-map.png', {
    caret: 'hide',
  });
});

function compareFeaturesById(
  left: Record<string, unknown>,
  right: Record<string, unknown>,
): number {
  const leftId = String(left.id);

  const rightId = String(right.id);

  const comparison = leftId.localeCompare(rightId);

  return comparison;
}

function getRenderedWeatherLayerIds(
  mapState: Awaited<ReturnType<typeof readMapState>>,
): string[] {
  const { renderedWeatherFeatures } = mapState;

  const possibleLayerIds = renderedWeatherFeatures.map(({ layer }) => {
    let layerId: string | undefined;

    if (layer !== undefined) {
      layerId = layer.id;
    }

    return layerId;
  });

  const isDefinedLayerId = (layerId: string | undefined): layerId is string => {
    const layerIdIsDefined = layerId !== undefined;

    return layerIdIsDefined;
  };

  const definedLayerIds = possibleLayerIds.filter(isDefinedLayerId);

  const uniqueLayerIds = new Set(definedLayerIds);

  const renderedLayerIds = [...uniqueLayerIds];

  const sortedRenderedLayerIds = renderedLayerIds.sort();

  return sortedRenderedLayerIds;
}
