import { expect, test } from '@playwright/test';

import {
  nationalParkBoundariesConfiguration,
  nationalParkBoundaryPropertiesConfiguration,
} from '../../national-park-boundary/display-national-parks/nationalParkBoundariesConfiguration.ts';
import { mapWeatherData } from './map-page.fixture.ts';
import {
  captureMapLibreInstance,
  moveMapToBoundaryCoordinate,
  readMapState,
  waitForMapCenter,
  waitForMapToFinishRendering,
  waitForMapZoom,
} from './map-page.helpers.ts';

const TEMPERATURE_LAYER_TIERS = [
  {
    labelLayerId: 'weather-points-broad-label',
    maxPopulationRank: 0,
    minZoom: 0,
    maxZoom: 6,
  },
  {
    labelLayerId: 'weather-points-regional-label',
    maxPopulationRank: 1,
    minZoom: 6,
    maxZoom: 7,
  },
  {
    labelLayerId: 'weather-points-park-label',
    maxPopulationRank: 3,
    minZoom: 7,
    maxZoom: 8.5,
  },
  {
    labelLayerId: 'weather-points-local-label',
    maxPopulationRank: 99,
    minZoom: 8.5,
    maxZoom: 24,
  },
];

test.beforeEach(async ({ context, page }, testInfo) => {
  await context.grantPermissions(['geolocation'], {
    origin: 'http://127.0.0.1:4173',
  });

  await context.setGeolocation({
    latitude: 51.507351,
    longitude: -0.127758,
  });

  await page.route(
    '**/r2-signed-url?asset=weather-data-cache',
    async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          url: '/sunny-spells/weather-cache',
          expiresAt: '2026-08-17T18:00:00.000Z',
        }),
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
  if (!/overview|restores the default/.test(testInfo.title)) {
    await page.evaluate(() =>
      globalThis.__mapPageE2EMap?.jumpTo({ center: [-3.2, 55.2], zoom: 6 }),
    );
  }
  await waitForMapToFinishRendering(page);
});

test('renders compact map controls', async ({ page }) => {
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

  await expect(resetMapViewButton).toHaveCSS('width', '45.5px');
  await expect(resetMapViewButton).toHaveCSS('height', '45.5px');
  await expect(geolocationButton).toBeEnabled();
  await expect(geolocationButton).toHaveCSS('width', '45.5px');
  await expect(geolocationButton).toHaveCSS('height', '45.5px');
  await expect(zoomInButton).toHaveCSS('width', '45.5px');
  await expect(zoomInButton).toHaveCSS('height', '45.5px');
  await expect(zoomOutButton).toHaveCSS('width', '45.5px');
  await expect(zoomOutButton).toHaveCSS('height', '45.5px');

  await expect(zoomInButton.locator('.maplibregl-ctrl-icon')).toHaveCSS(
    'background-size',
    '45.5px 45.5px',
  );

  await expect(zoomOutButton.locator('.maplibregl-ctrl-icon')).toHaveCSS(
    'background-size',
    '45.5px 45.5px',
  );
});

test('renders the outward-arrow reset above location and zoom', async ({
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

  const resetIcon = resetMapViewButton.locator(
    '.maplibregl-ctrl-reset-view-icon',
  );

  await expect(resetIcon).toHaveCSS('width', '19.5px');
  await expect(resetIcon).toHaveCSS('height', '19.5px');
  await expect(resetIcon).toHaveCSS('mask-size', 'contain');
  await expect(resetIcon).toHaveCSS('background-color', 'rgb(51, 51, 51)');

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

  const initialState = await readMapState(page);
  await zoomInButton.click();
  await waitForMapZoom(page, initialState.zoom + 1);

  await resetMapViewButton.click();

  await expect
    .poll(async () => (await readMapState(page)).center.lng)
    .toBeCloseTo(-4.5, 1);

  const mapState = await readMapState(page);

  expect(mapState.center.lng).toBeCloseTo(-4.5, 1);
  expect(mapState.center.lat).toBeGreaterThan(55);
  expect(mapState.zoom).toBeLessThan(initialState.zoom);
});

test('shows park names when their labels fit inside the boundaries', async ({
  page,
}) => {
  const labelId = 'national-park-boundaries-label';

  const before = await page.evaluate(
    (id) => globalThis.__mapPageE2EMap?.queryRenderedFeatures({ layers: [id] }),
    labelId,
  );
  expect(before?.map(({ properties }) => properties.name)).not.toContain(
    'North York Moors',
  );
  await page.evaluate(() =>
    globalThis.__mapPageE2EMap?.jumpTo({ center: [-0.9, 54.35], zoom: 8 }),
  );
  await waitForMapToFinishRendering(page);
  const names = await page.evaluate(
    (id) =>
      globalThis.__mapPageE2EMap
        ?.queryRenderedFeatures({ layers: [id] })
        .map(({ properties }) => properties.name),
    labelId,
  );
  expect(names).toContain('North York Moors');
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
    const labelLayer = mapState.layers.find(
      ({ id }) => id === expectedTier.labelLayerId,
    );

    const expectedFilter = [
      '<=',
      ['get', 'populationRank'],
      expectedTier.maxPopulationRank,
    ];

    expect(labelLayer).toMatchObject({
      type: 'symbol',
      minzoom: expectedTier.minZoom,
      maxzoom: expectedTier.maxZoom,
      filter: expectedFilter,
      layout: {
        'icon-image': 'weather-temperature-pill',
        'icon-optional': false,
        'text-optional': false,
        'icon-allow-overlap': false,
        'icon-ignore-placement': false,
        'icon-padding': 4,
        'text-padding': 4,
        'symbol-sort-key': ['get', 'populationRank'],
        'text-allow-overlap': false,
        'text-field': [
          'step',
          ['zoom'],
          ['get', 'temperatureLabel'],
          8,
          ['concat', ['get', 'name'], '  ', ['get', 'temperatureLabel']],
        ],
        'text-ignore-placement': false,
        'text-anchor': 'center',
        'text-font': ['Noto Sans Regular'],
        'text-offset': [0, 0],
        'text-max-width': 100,
        'icon-text-fit': 'width',
        'icon-size': ['interpolate', ['linear'], ['zoom'], 5, 0.8, 10, 1],
        'text-size': ['interpolate', ['linear'], ['zoom'], 5, 10, 10, 12],
      },
      paint: {
        'text-color': '#203454',
        'text-halo-blur': 0,
        'text-halo-color': '#FFFFFF',
        'text-halo-width': 0,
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
    'weather-points-regional-label',
  ]);

  await zoomInButton.click();
  await waitForMapZoom(page, 7);

  expect(getRenderedTemperatureLayerIds(await readMapState(page))).toEqual([
    'weather-points-park-label',
  ]);

  await zoomInButton.click();
  await waitForMapZoom(page, 8);
  await zoomInButton.click();
  await waitForMapZoom(page, 9);

  expect(getRenderedTemperatureLayerIds(await readMapState(page))).toEqual([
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
  expect(canvasBounds).not.toBeNull();

  if (containerBounds === null || canvasBounds === null) {
    throw new Error('The map container or canvas has no rendered bounds');
  }

  expect(canvasBounds.x).toBe(containerBounds.x);
  expect(canvasBounds.y).toBe(containerBounds.y);
  expect(Math.abs(canvasBounds.width - containerBounds.width)).toBeLessThan(1);
  expect(Math.abs(canvasBounds.height - containerBounds.height)).toBeLessThan(
    1,
  );

  const navigationBounds = await page
    .getByRole('navigation', { name: 'Primary navigation' })
    .boundingBox();

  if (navigationBounds === null) {
    throw new Error('Navigation has no rendered bounds');
  }

  expect(containerBounds.width).toBe(1280);
  expect(containerBounds.y + containerBounds.height).toBe(navigationBounds.y);
  expect(mapState.center.lng).toBeCloseTo(-2.25, 1);
  expect(mapState.center.lat).toBeGreaterThan(55);
  expect(mapState.zoom).toBeLessThan(6);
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
      'text-size': ['interpolate', ['linear'], ['zoom'], 8, 14, 12, 17, 16, 20],
      'text-allow-overlap': false,
      'text-ignore-placement': false,
    },
  });
  expect(cityLayer).toMatchObject({
    minzoom: 5,
    layout: {
      'text-size': ['interpolate', ['linear'], ['zoom'], 5, 16, 9, 19, 14, 23],
      'text-allow-overlap': false,
      'text-ignore-placement': false,
    },
  });
  expect(capitalLayer).toMatchObject({
    minzoom: 5,
    layout: {
      'text-size': ['interpolate', ['linear'], ['zoom'], 5, 17, 9, 20, 14, 24],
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

test('keeps names and temperatures inside pills in the detailed mobile view', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() =>
    globalThis.__mapPageE2EMap?.jumpTo({ center: [-0.9, 54.35], zoom: 9 }),
  );
  await waitForMapToFinishRendering(page);
  const parkNames = await page.evaluate(() =>
    globalThis.__mapPageE2EMap
      ?.queryRenderedFeatures({ layers: ['national-park-boundaries-label'] })
      .map(({ properties }) => properties.name),
  );
  expect(parkNames).toContain('North York Moors');
  await expect(
    page.getByLabel('Interactive map of UK national parks'),
  ).toHaveScreenshot('named-weather-pills.png', { caret: 'hide' });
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

for (const width of [320, 430]) {
  test(`fits Britain and Ireland in the mobile overview at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 932 });
    await page.reload();
    await captureMapLibreInstance(page);
    await waitForMapToFinishRendering(page);
    const initialZoom = (await readMapState(page)).zoom;
    await page.screenshot({
      path: `/tmp/sunny-spells-map-initial-${width}.png`,
    });
    await page
      .getByRole('button', { name: 'Reset map to default view' })
      .click();
    const mapContainer = page.getByLabel(
      'Interactive map of UK national parks',
    );
    await expect
      .poll(async () =>
        page.evaluate(() => {
          const map = globalThis.__mapPageE2EMap;
          if (!map) return false;
          const corners: [number, number][] = [
            [-11, 49.8],
            [2, 61],
          ];
          return corners.every((corner) => {
            const point = map.project(corner);
            return (
              point.x >= 20 &&
              point.x <= innerWidth - 20 &&
              point.y >= 20 &&
              point.y <= innerHeight - 100
            );
          });
        }),
      )
      .toBe(true);
    expect((await readMapState(page)).zoom).toBeLessThan(initialZoom);
    await mapContainer.screenshot({
      path: `/tmp/sunny-spells-map-${width}.png`,
    });
  });
}

test('animates both zoom buttons through intermediate zoom levels', async ({
  page,
}) => {
  const mapContainer = page.getByLabel('Interactive map of UK national parks');
  await mapContainer
    .getByRole('button', { name: 'Zoom in', exact: true })
    .click();
  await page.waitForTimeout(150);
  const zoomingIn = await page.evaluate(() =>
    globalThis.__mapPageE2EMap?.getZoom(),
  );
  expect(zoomingIn).toBeGreaterThan(6);
  expect(zoomingIn).toBeLessThan(7);
  await waitForMapZoom(page, 7);
  await mapContainer
    .getByRole('button', { name: 'Zoom out', exact: true })
    .click();
  await page.waitForTimeout(150);
  const zoomingOut = await page.evaluate(() =>
    globalThis.__mapPageE2EMap?.getZoom(),
  );
  expect(zoomingOut).toBeGreaterThan(6);
  expect(zoomingOut).toBeLessThan(7);
  await waitForMapZoom(page, 6);
});

test('keeps crowded dots and temperatures together as one visible marker', async ({
  page,
}) => {
  await page.evaluate(() => {
    const map = globalThis.__mapPageE2EMap;

    const features = [10, 11].map((temperature) => ({
      type: 'Feature',
      properties: {
        id: String(temperature),
        populationRank: 0,
        temperatureLabel: `${temperature}°C`,
      },
      geometry: { type: 'Point', coordinates: [-3.2, 55.2] },
    }));
    map
      ?.getSource('weather-points')
      ?.setData({ type: 'FeatureCollection', features });
  });
  await expect
    .poll(async () => {
      const state = await readMapState(page);
      return new Set(
        state.renderedTemperatureFeatures.map(
          ({ properties }) => properties.id,
        ),
      ).size;
    })
    .toBe(1);
  const state = await readMapState(page);
  expect(
    state.layers.filter(
      ({ id, type }) => id.startsWith('weather-points-') && type === 'circle',
    ),
  ).toHaveLength(0);
});
