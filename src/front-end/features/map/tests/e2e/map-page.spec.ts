import { expect, test } from '@playwright/test';

import {
  nationalParkBoundariesConfiguration,
  nationalParkBoundaryPropertiesConfiguration,
} from '../../national-park-boundary/nationalParkBoundariesConfiguration.ts';
import { mapWeatherData } from './map-page.fixture.ts';
import {
  captureMapLibreInstance,
  moveMapToBoundaryCoordinate,
  readMapState,
  waitForMapCenter,
  waitForMapToFinishRendering,
  waitForMapZoom,
} from './map-page.helpers.ts';

const EXPECTED_CENTER = {
  lng: -3.2,
  lat: 55.2,
};

const TEMPERATURE_LAYER_TIERS = [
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

test.beforeEach(async ({ context, page }) => {
  await context.grantPermissions(['geolocation'], {
    origin: 'http://127.0.0.1:4173',
  });

  await context.setGeolocation({
    latitude: 51.507351,
    longitude: -0.127758,
  });

  await page.route(
    '**/signed-asset-url?asset=weather-data-cache',
    async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ url: '/sunny-spells/weather-cache' }),
      });
    },
  );

  await page.route('**/sunny-spells/weather-cache', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mapWeatherData),
    });
  });

  await page.goto('/map');

  await expect(
    page.getByLabel('Interactive map of UK national parks'),
  ).toBeVisible();

  await captureMapLibreInstance(page);
  await waitForMapToFinishRendering(page);
});

test('renders large, readable map controls', async ({ page }) => {
  const mapContainer = page.getByLabel('Interactive map of UK national parks');

  const resetMapViewButton = mapContainer.getByRole('button', {
    name: 'Reset map to default view',
  });

  const geolocationButton = mapContainer.getByRole('button', {
    name: 'Find my location',
  });

  const zoomInButton = mapContainer.getByRole('button', { name: 'Zoom in' });

  const zoomOutButton = mapContainer.getByRole('button', {
    name: 'Zoom out',
  });

  await expect(resetMapViewButton).toHaveCSS('width', '70px');
  await expect(resetMapViewButton).toHaveCSS('height', '70px');
  await expect(geolocationButton).toBeEnabled();
  await expect(geolocationButton).toHaveCSS('width', '70px');
  await expect(geolocationButton).toHaveCSS('height', '70px');
  await expect(zoomInButton).toHaveCSS('width', '70px');
  await expect(zoomInButton).toHaveCSS('height', '70px');
  await expect(zoomOutButton).toHaveCSS('width', '70px');
  await expect(zoomOutButton).toHaveCSS('height', '70px');

  await expect(zoomInButton.locator('.maplibregl-ctrl-icon')).toHaveCSS(
    'background-size',
    '70px 70px',
  );

  await expect(zoomOutButton.locator('.maplibregl-ctrl-icon')).toHaveCSS(
    'background-size',
    '70px 70px',
  );
});

test('renders the empty-square reset above location and zoom', async ({
  page,
}) => {
  const mapContainer = page.getByLabel('Interactive map of UK national parks');

  const resetMapViewButton = mapContainer.getByRole('button', {
    name: 'Reset map to default view',
  });

  const geolocationButton = mapContainer.getByRole('button', {
    name: 'Find my location',
  });

  const zoomInButton = mapContainer.getByRole('button', { name: 'Zoom in' });

  const squareIcon = resetMapViewButton.locator(
    '.maplibregl-ctrl-reset-view-icon',
  );

  await expect(squareIcon).toHaveCSS('width', '30px');
  await expect(squareIcon).toHaveCSS('height', '30px');
  await expect(squareIcon).toHaveCSS('border-top-width', '5px');
  await expect(squareIcon).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');

  const resetMapViewBounds = await resetMapViewButton.boundingBox();

  const geolocationBounds = await geolocationButton.boundingBox();

  const zoomInBounds = await zoomInButton.boundingBox();

  expect(resetMapViewBounds).not.toBeNull();
  expect(geolocationBounds).not.toBeNull();
  expect(zoomInBounds).not.toBeNull();

  if (resetMapViewBounds === null) {
    throw new Error('The reset-map-view control bounds are unavailable');
  }

  if (geolocationBounds === null) {
    throw new Error('The geolocation control bounds are unavailable');
  }

  if (zoomInBounds === null) {
    throw new Error('The zoom-in control bounds are unavailable');
  }

  expect(resetMapViewBounds.y).toBeLessThan(geolocationBounds.y);
  expect(geolocationBounds.y).toBeLessThan(zoomInBounds.y);
});

test('moves the map to the user location when the target is pressed', async ({
  page,
}) => {
  const expectedUserLocation = {
    lng: -0.127758,
    lat: 51.507351,
  };

  const geolocationButton = page
    .getByLabel('Interactive map of UK national parks')
    .getByRole('button', { name: 'Find my location' });

  await expect(geolocationButton).toBeEnabled();

  await geolocationButton.click();

  await waitForMapCenter(page, expectedUserLocation);
  await waitForMapZoom(page, 15);

  const mapState = await readMapState(page);

  expect(mapState.center.lng).toBeCloseTo(expectedUserLocation.lng, 4);
  expect(mapState.center.lat).toBeCloseTo(expectedUserLocation.lat, 4);
  expect(mapState.zoom).toBeCloseTo(15, 5);
});

test('restores the default UK view when the square button is pressed', async ({
  page,
}) => {
  const mapContainer = page.getByLabel('Interactive map of UK national parks');

  const zoomInButton = mapContainer.getByRole('button', { name: 'Zoom in' });

  const resetMapViewButton = mapContainer.getByRole('button', {
    name: 'Reset map to default view',
  });

  await zoomInButton.click();
  await waitForMapZoom(page, 7);

  await resetMapViewButton.click();

  await waitForMapCenter(page, EXPECTED_CENTER);
  await waitForMapZoom(page, 6);

  const mapState = await readMapState(page);

  expect(mapState.center.lng).toBeCloseTo(EXPECTED_CENTER.lng, 5);
  expect(mapState.center.lat).toBeCloseTo(EXPECTED_CENTER.lat, 5);
  expect(mapState.zoom).toBeCloseTo(6, 5);
});

test('renders every official national-park boundary with the intended polygon styling', async ({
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
  const nationalParkKeys = Object.keys(
    nationalParkBoundariesConfiguration,
  ) as Array<keyof typeof nationalParkBoundariesConfiguration>;

  const expectedBoundaryFeatures = nationalParkKeys.map((nationalParkKey) => {
    const geometry = nationalParkBoundariesConfiguration[nationalParkKey];

    const { id, name } =
      nationalParkBoundaryPropertiesConfiguration[nationalParkKey];

    const expectedBoundaryFeature = {
      id,
      name,
      geometry,
    };

    return expectedBoundaryFeature;
  });

  const actualBoundaryFeatures = mapState.boundaryFeatures.map(
    ({ geometry, properties }) => {
      const actualBoundaryFeature = {
        id: String(properties.id),
        name: String(properties.name),
        geometry,
      };

      return actualBoundaryFeature;
    },
  );

  expect(expectedBoundaryFeatures).toHaveLength(15);
  expect(actualBoundaryFeatures).toHaveLength(15);
  expect(actualBoundaryFeatures.sort(compareFeaturesById)).toEqual(
    expectedBoundaryFeatures.sort(compareFeaturesById),
  );
  expect(mapState.renderedBoundaryFeatures.length).toBeGreaterThan(0);
  expect(fillLayer).toMatchObject({
    type: 'fill',
    paint: {
      'fill-color': '#6F8F63',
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
      'line-color': '#1F5F2A',
      'line-opacity': 1,
      'line-width': ['interpolate', ['linear'], ['zoom'], 5, 3, 10, 5],
    },
  });

  for (const nationalPark of Object.values(mapWeatherData.nationalParks)) {
    const representativePoint = nationalPark.points[0];

    if (representativePoint === undefined) {
      throw new Error(`${nationalPark.name} has no representative point`);
    }

    const { lat, lon } = representativePoint.coordinate;

    await moveMapToBoundaryCoordinate(page, lon, lat);

    const focusedMapState = await readMapState(page);

    const renderedBoundaryIds = focusedMapState.renderedBoundaryFeatures.map(
      ({ properties }) => properties.id,
    );

    expect(renderedBoundaryIds).toContain(nationalPark.id);
  }
});

test('renders every temperature point with the correctly rounded label', async ({
  page,
}) => {
  const mapState = await readMapState(page);

  const expectedTemperaturePointGroups = Object.values(
    mapWeatherData.nationalParks,
  ).map((park) => {
    const parkTemperaturePoints = park.points.map((point) => {
      const temperature = Math.round(point.weather.temperature.value);

      const expectedTemperaturePoint = {
        id: point.id,
        name: point.name,
        parkName: park.name,
        populationRank: point.populationRank,
        temperature,
        temperatureLabel: `${temperature}°C`,
      };

      return expectedTemperaturePoint;
    });

    return parkTemperaturePoints;
  });

  const expectedTemperaturePoints = expectedTemperaturePointGroups.flat();

  const actualTemperaturePoints = mapState.temperatureFeatures
    .map(({ properties }) => properties)
    .sort(compareFeaturesById);

  expect(actualTemperaturePoints).toEqual(
    expectedTemperaturePoints.sort(compareFeaturesById),
  );
});

test('uses readable, collision-aware temperature labels at every zoom tier', async ({
  page,
}) => {
  const mapState = await readMapState(page);

  for (const expectedTier of TEMPERATURE_LAYER_TIERS) {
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
        'circle-color': '#35A6C8',
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 5, 7, 10, 11],
        'circle-stroke-color': '#FFFFFF',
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
        'text-color': '#1F352D',
        'text-halo-blur': 2,
        'text-halo-color': '#FFFFFF',
        'text-halo-width': 8,
      },
    });
  }

  expect(mapState.renderedTemperatureFeatures.length).toBeGreaterThan(0);

  for (const renderedTemperatureFeature of mapState.renderedTemperatureFeatures) {
    const { temperatureLabel } = renderedTemperatureFeature.properties;

    expect(temperatureLabel).toMatch(/^-?\d+°C$/);
  }
});

test('reveals progressively more temperature detail while zooming in', async ({
  page,
}) => {
  const zoomInButton = page
    .getByLabel('Interactive map of UK national parks')
    .getByRole('button', { name: 'Zoom in' });

  expect(getRenderedTemperatureLayerIds(await readMapState(page))).toEqual([
    'weather-points-regional-circle',
    'weather-points-regional-label',
  ]);

  await zoomInButton.click();
  await waitForMapZoom(page, 7);

  expect(getRenderedTemperatureLayerIds(await readMapState(page))).toEqual([
    'weather-points-park-circle',
    'weather-points-park-label',
  ]);

  await zoomInButton.click();
  await waitForMapZoom(page, 8);
  await zoomInButton.click();
  await waitForMapZoom(page, 9);

  expect(getRenderedTemperatureLayerIds(await readMapState(page))).toEqual([
    'weather-points-local-circle',
    'weather-points-local-label',
  ]);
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

/**
 * Orders temperature feature properties by their stable identifier.
 *
 * @param left - The left feature properties.
 * @param right - The right feature properties.
 * @returns The locale comparison of the two identifiers.
 */
function compareFeaturesById(
  left: Record<string, unknown>,
  right: Record<string, unknown>,
): number {
  const leftId = String(left.id);

  const rightId = String(right.id);

  const comparison = leftId.localeCompare(rightId);

  return comparison;
}

/**
 * Finds the unique temperature layer IDs represented in rendered features.
 *
 * @param mapState - The inspected current map state.
 * @returns Sorted IDs for the currently rendered temperature layers.
 */
function getRenderedTemperatureLayerIds(
  mapState: Awaited<ReturnType<typeof readMapState>>,
): string[] {
  const { renderedTemperatureFeatures } = mapState;

  const possibleLayerIds = renderedTemperatureFeatures.map(({ layer }) => {
    let layerId: string | undefined;

    if (layer !== undefined) {
      layerId = layer.id;
    }

    return layerId;
  });

  /**
   * Determines whether an inspected layer identifier is available.
   *
   * @param layerId - The optional inspected layer identifier.
   * @returns Whether the identifier is defined.
   */
  const isDefinedLayerId = (layerId: string | undefined): layerId is string => {
    const layerIdIsDefined = layerId !== undefined;

    return layerIdIsDefined;
  };

  const definedLayerIds = possibleLayerIds.filter(isDefinedLayerId);

  const uniqueLayerIds = new Set(definedLayerIds);

  const renderedLayerIds = Array.from(uniqueLayerIds);

  const sortedRenderedLayerIds = renderedLayerIds.sort();

  return sortedRenderedLayerIds;
}
