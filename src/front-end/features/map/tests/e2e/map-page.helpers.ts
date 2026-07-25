import { expect, type Page } from '@playwright/test';

import type {
  MapCaptureDetails,
  MapPageE2EMap,
  MapState,
} from '../../types/mapE2ETypes.ts';

declare global {
  var __mapPageE2EMap: MapPageE2EMap | undefined;
}

export async function captureMapLibreInstance(page: Page): Promise<void> {
  const devtoolsSession = await page.context().newCDPSession(page);

  const prototypeEvaluation = await devtoolsSession.send('Runtime.evaluate', {
    expression: `(async () => {
      const resourceEntries = performance.getEntriesByType('resource');

      const resourceUrls = resourceEntries.map((resourceEntry) => {
        const { name: resourceUrl } = resourceEntry;

        return resourceUrl;
      });

      const isMapLibreModuleUrl = (resourceUrl) => {
        const mapLibreModulePath =
          '/node_modules/.vite/deps/maplibre-gl.js';
        const matchesMapLibreModule = resourceUrl.includes(
          mapLibreModulePath,
        );

        return matchesMapLibreModule;
      };

      const moduleUrl = resourceUrls.find(isMapLibreModuleUrl);

      if (!moduleUrl) {
        throw new Error('Could not locate the loaded MapLibre module');
      }

      const mapLibreModule = await import(moduleUrl);
      const mapLibreDefaultExport = mapLibreModule.default;
      const mapConstructor = mapLibreDefaultExport.Map;
      const mapPrototype = mapConstructor.prototype;

      return mapPrototype;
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
      const isConnectedMap = (candidate) => {
        const candidateExists = Boolean(candidate);

        if (!candidateExists) {
          return false;
        }

        const hasGetContainer =
          typeof candidate.getContainer === 'function';

        if (!hasGetContainer) {
          return false;
        }

        const container = candidate.getContainer();
        const containerIsConnected = container.isConnected;

        return containerIsConnected;
      };

      const connectedMap = this.find(isConnectedMap);

      globalThis.__mapPageE2EMap = connectedMap;

      const candidates = this.map((candidate) => {
        let constructorName;
        let hasGetContainer = false;
        let connected;

        const candidateExists = candidate !== undefined;

        if (candidateExists) {
          const constructorExists = candidate.constructor !== undefined;

          if (constructorExists) {
            constructorName = candidate.constructor.name;
          }

          hasGetContainer =
            typeof candidate.getContainer === 'function';

          if (hasGetContainer) {
            const container = candidate.getContainer();

            connected = container.isConnected;
          }
        }

        const candidateDetails = {
          constructorName,
          hasGetContainer,
          connected,
        };

        return candidateDetails;
      });

      const captureDetails = {
        captured: Boolean(globalThis.__mapPageE2EMap),
        candidates,
      };

      return captureDetails;
    }`,
    returnByValue: true,
  });

  await devtoolsSession.detach();

  const captureDetails = captureResult.result.value;

  if (!isCaptureDetails(captureDetails)) {
    throw new Error('Could not read the MapLibre capture result');
  }

  const { candidates, captured } = captureDetails;

  const candidateDetails = JSON.stringify(candidates);

  expect(captured, candidateDetails).toBe(true);
}

export async function waitForMapToFinishRendering(page: Page): Promise<void> {
  const mapHasFinishedRendering = (): boolean => {
    const map = globalThis.__mapPageE2EMap;

    if (map === undefined) {
      return false;
    }

    const mapStyleIsLoaded = map.isStyleLoaded();

    const mapTilesAreLoaded = map.areTilesLoaded();

    const boundarySource = map.getSource('national-park-boundaries');

    const weatherPointSource = map.getSource('weather-points');

    const boundarySourceIsAvailable = boundarySource !== undefined;

    const weatherPointSourceIsAvailable = weatherPointSource !== undefined;

    if (!mapStyleIsLoaded) {
      return false;
    }

    if (!mapTilesAreLoaded) {
      return false;
    }

    if (!boundarySourceIsAvailable) {
      return false;
    }

    if (!weatherPointSourceIsAvailable) {
      return false;
    }

    return true;
  };

  await page.waitForFunction(mapHasFinishedRendering);

  const renderSettlingDuration = 250;

  await page.waitForTimeout(renderSettlingDuration);
}

export async function waitForMapZoom(
  page: Page,
  expectedZoom: number,
): Promise<void> {
  const mapHasReachedExpectedZoom = (zoom: number): boolean => {
    const map = globalThis.__mapPageE2EMap;

    if (map === undefined) {
      return false;
    }

    const actualZoom = map.getZoom();

    const zoomDifference = Math.abs(actualZoom - zoom);

    const zoomMatches = zoomDifference < 0.00001;

    const mapTilesAreLoaded = map.areTilesLoaded();

    if (!zoomMatches) {
      return false;
    }

    if (!mapTilesAreLoaded) {
      return false;
    }

    return true;
  };

  await page.waitForFunction(mapHasReachedExpectedZoom, expectedZoom);

  const renderSettlingDuration = 250;

  await page.waitForTimeout(renderSettlingDuration);
}

export async function readMapState(page: Page): Promise<MapState> {
  const readMapStateFromBrowser = (): MapState => {
    const map = globalThis.__mapPageE2EMap;

    if (map === undefined) {
      throw new Error('The MapLibre instance has not been captured');
    }

    const style = map.getStyle();

    const { layers, sources } = style;

    const weatherLayers = layers.filter(({ id }) => {
      const isWeatherLayer = id.startsWith('weather-points-');

      return isWeatherLayer;
    });

    const weatherLayerIds = weatherLayers.map(({ id }) => id);

    const configuredCityLayerIds = ['label_city', 'label_city_capital'];

    const cityLayerIds = configuredCityLayerIds.filter((layerId) => {
      const cityLayerExists = layers.some(({ id }) => {
        const layerIdMatches = id === layerId;

        return layerIdMatches;
      });

      return cityLayerExists;
    });

    const boundarySource = map.getSource('national-park-boundaries');

    const serializedBoundarySource = boundarySource.serialize();

    const boundaryFeatures = serializedBoundarySource.data.features;

    const weatherPointSource = map.getSource('weather-points');

    const serializedWeatherPointSource = weatherPointSource.serialize();

    const weatherFeatures = serializedWeatherPointSource.data.features;

    const boundaryLayerIds = [
      'national-park-boundaries-fill',
      'national-park-boundaries-outline',
    ];

    const boundaryFeatureQuery = {
      layers: boundaryLayerIds,
    };

    const weatherFeatureQuery = {
      layers: weatherLayerIds,
    };

    const cityFeatureQuery = {
      layers: cityLayerIds,
    };

    const renderedBoundaryFeatures =
      map.queryRenderedFeatures(boundaryFeatureQuery);

    const renderedWeatherFeatures =
      map.queryRenderedFeatures(weatherFeatureQuery);

    const renderedCityFeatures = map.queryRenderedFeatures(cityFeatureQuery);

    const mapState: MapState = {
      center: map.getCenter(),
      zoom: map.getZoom(),
      bearing: map.getBearing(),
      pitch: map.getPitch(),
      styleLoaded: map.isStyleLoaded(),
      tilesLoaded: map.areTilesLoaded(),
      sources,
      layers,
      boundaryFeatures,
      weatherFeatures,
      renderedBoundaryFeatures,
      renderedWeatherFeatures,
      renderedCityFeatures,
    };

    return mapState;
  };

  const mapState = await page.evaluate(readMapStateFromBrowser);

  return mapState;
}

function isCaptureDetails(value: unknown): value is MapCaptureDetails {
  const valueIsObject = typeof value === 'object';

  const valueIsNotNull = value !== null;

  if (!valueIsObject) {
    return false;
  }

  if (!valueIsNotNull) {
    return false;
  }

  const hasCapturedProperty = 'captured' in value;

  const hasCandidatesProperty = 'candidates' in value;

  if (!hasCapturedProperty) {
    return false;
  }

  if (!hasCandidatesProperty) {
    return false;
  }

  const capturedIsBoolean = typeof value.captured === 'boolean';

  const candidatesIsArray = Array.isArray(value.candidates);

  if (!capturedIsBoolean) {
    return false;
  }

  if (!candidatesIsArray) {
    return false;
  }

  return true;
}
