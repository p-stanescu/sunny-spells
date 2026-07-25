import { expect, type Page } from '@playwright/test';

type MapLayer = {
  id: string;
  type: string;
  minzoom?: number;
  maxzoom?: number;
  filter?: unknown;
  layout?: Record<string, unknown>;
  paint?: Record<string, unknown>;
};

type MapFeature = {
  properties: Record<string, unknown>;
  geometry?: unknown;
  layer?: {
    id: string;
  };
};

type GeoJsonSource = {
  serialize(): {
    data: {
      features: MapFeature[];
    };
  };
};

type MapPageE2EMap = {
  getCenter(): { lng: number; lat: number };
  getZoom(): number;
  getBearing(): number;
  getPitch(): number;
  isStyleLoaded(): boolean;
  areTilesLoaded(): boolean;
  getSource(sourceId: string): GeoJsonSource;
  getStyle(): {
    sources: Record<string, unknown>;
    layers: MapLayer[];
  };
  queryRenderedFeatures(options: { layers: string[] }): MapFeature[];
};

type CaptureDetails = {
  captured: boolean;
  candidates: unknown[];
};

declare global {
  var __mapPageE2EMap: MapPageE2EMap | undefined;
}

export type MapState = {
  center: {
    lng: number;
    lat: number;
  };
  zoom: number;
  bearing: number;
  pitch: number;
  styleLoaded: boolean;
  tilesLoaded: boolean;
  sources: Record<string, unknown>;
  layers: MapLayer[];
  boundaryFeatures: MapFeature[];
  weatherFeatures: MapFeature[];
  renderedBoundaryFeatures: MapFeature[];
  renderedWeatherFeatures: MapFeature[];
  renderedCityFeatures: MapFeature[];
};

export async function captureMapLibreInstance(page: Page): Promise<void> {
  const devtoolsSession = await page.context().newCDPSession(page);

  const prototypeEvaluation = await devtoolsSession.send('Runtime.evaluate', {
    expression: `(async () => {
      const moduleUrl = performance
        .getEntriesByType('resource')
        .map(({ name }) => name)
        .find((url) => url.includes('/node_modules/.vite/deps/maplibre-gl.js'));

      if (!moduleUrl) {
        throw new Error('Could not locate the loaded MapLibre module');
      }

      return (await import(moduleUrl)).default.Map.prototype;
    })()`,
    awaitPromise: true,
  });

  const prototypeObjectId = prototypeEvaluation.result.objectId;

  if (!prototypeObjectId) {
    throw new Error('Could not resolve the MapLibre Map prototype');
  }

  const mapObjects = await devtoolsSession.send('Runtime.queryObjects', {
    prototypeObjectId,
  });

  const mapObjectsId = mapObjects.objects.objectId;

  if (!mapObjectsId) {
    throw new Error('Could not query live MapLibre Map instances');
  }

  const captureResult = await devtoolsSession.send('Runtime.callFunctionOn', {
    objectId: mapObjectsId,
    functionDeclaration: `function () {
      globalThis.__mapPageE2EMap = this.find(
        (candidate) =>
          candidate &&
          typeof candidate.getContainer === 'function' &&
          candidate.getContainer().isConnected,
      );

      return {
        captured: Boolean(globalThis.__mapPageE2EMap),
        candidates: this.map((candidate) => ({
          constructorName: candidate?.constructor?.name,
          hasGetContainer: typeof candidate?.getContainer === 'function',
          connected: candidate?.getContainer?.().isConnected,
        })),
      };
    }`,
    returnByValue: true,
  });

  await devtoolsSession.detach();

  const captureDetails = captureResult.result.value;

  if (!isCaptureDetails(captureDetails)) {
    throw new Error('Could not read the MapLibre capture result');
  }

  expect(
    captureDetails.captured,
    JSON.stringify(captureDetails.candidates),
  ).toBe(true);
}

export async function waitForMapToFinishRendering(page: Page): Promise<void> {
  await page.waitForFunction(() => {
    const map = globalThis.__mapPageE2EMap;

    return (
      map?.isStyleLoaded() === true &&
      map.areTilesLoaded() &&
      map.getSource('national-park-boundaries') !== undefined &&
      map.getSource('weather-points') !== undefined
    );
  });

  await page.waitForTimeout(250);
}

export async function waitForMapZoom(
  page: Page,
  expectedZoom: number,
): Promise<void> {
  await page.waitForFunction((zoom) => {
    const map = globalThis.__mapPageE2EMap;

    return (
      map !== undefined &&
      Math.abs(map.getZoom() - zoom) < 0.00001 &&
      map.areTilesLoaded() === true
    );
  }, expectedZoom);

  await page.waitForTimeout(250);
}

export async function readMapState(page: Page): Promise<MapState> {
  return page.evaluate(() => {
    const map = globalThis.__mapPageE2EMap;

    if (!map) {
      throw new Error('The MapLibre instance has not been captured');
    }

    const style = map.getStyle();

    const weatherLayerIds = style.layers
      .filter(({ id }) => id.startsWith('weather-points-'))
      .map(({ id }) => id);

    const cityLayerIds = ['label_city', 'label_city_capital'].filter(
      (layerId) => style.layers.some(({ id }) => id === layerId),
    );

    return {
      center: map.getCenter(),
      zoom: map.getZoom(),
      bearing: map.getBearing(),
      pitch: map.getPitch(),
      styleLoaded: map.isStyleLoaded(),
      tilesLoaded: map.areTilesLoaded(),
      sources: style.sources,
      layers: style.layers,
      boundaryFeatures: map.getSource('national-park-boundaries').serialize()
        .data.features,
      weatherFeatures: map.getSource('weather-points').serialize().data
        .features,
      renderedBoundaryFeatures: map.queryRenderedFeatures({
        layers: [
          'national-park-boundaries-fill',
          'national-park-boundaries-outline',
        ],
      }),
      renderedWeatherFeatures: map.queryRenderedFeatures({
        layers: weatherLayerIds,
      }),
      renderedCityFeatures: map.queryRenderedFeatures({
        layers: cityLayerIds,
      }),
    };
  });
}

function isCaptureDetails(value: unknown): value is CaptureDetails {
  return (
    typeof value === 'object' &&
    value !== null &&
    'captured' in value &&
    typeof value.captured === 'boolean' &&
    'candidates' in value &&
    Array.isArray(value.candidates)
  );
}
