import { expect, type Page } from '@playwright/test';
import type { GeoJSONSource, Map } from 'maplibre-gl';

import type { MapCaptureDetails, MapState } from './map-page.types.ts';

declare global {
  var __mapPageE2EMap: Map | undefined;
}

export async function captureMapLibreInstance(page: Page): Promise<void> {
  await expect(page.locator('.maplibregl-canvas')).toBeVisible();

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
      const mapConstructor = mapLibreModule.Map;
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

        const hasGetCanvas =
          typeof candidate.getCanvas === 'function';

        if (!hasGetCanvas) {
          return false;
        }

        const canvas = candidate.getCanvas();
        // StrictMode can leave a removed map pointing at the same React container.
        // Its own canvas is detached, so only the current map can match.
        const canvasIsConnected = canvas?.isConnected === true;

        return canvasIsConnected;
      };

      const connectedMap = this.find(isConnectedMap);

      globalThis.__mapPageE2EMap = connectedMap;

      const candidates = this.map((candidate) => {
        let constructorName;
        let hasGetCanvas = false;
        let connected;

        const candidateExists = candidate !== undefined;

        if (candidateExists) {
          const constructorExists = candidate.constructor !== undefined;

          if (constructorExists) {
            constructorName = candidate.constructor.name;
          }

          hasGetCanvas =
            typeof candidate.getCanvas === 'function';

          if (hasGetCanvas) {
            const canvas = candidate.getCanvas();

            connected = canvas?.isConnected === true;
          }
        }

        const candidateDetails = {
          constructorName,
          hasGetCanvas,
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

    const boundarySourceIsAvailable = boundarySource !== undefined;

    const temperatureSource = map.getSource('weather-points');

    const temperatureSourceIsAvailable = temperatureSource !== undefined;

    if (!mapStyleIsLoaded) {
      return false;
    }

    if (!mapTilesAreLoaded) {
      return false;
    }

    if (!boundarySourceIsAvailable) {
      return false;
    }

    if (!temperatureSourceIsAvailable) {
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

/**
 * Waits until the captured MapLibre map is centered on the expected coordinate.
 *
 * @param page - The Playwright page containing the captured map.
 * @param expectedCenter - The longitude and latitude the map should reach.
 * @returns A promise that resolves after the map reaches the coordinate.
 */
export async function waitForMapCenter(
  page: Page,
  expectedCenter: {
    lng: number;
    lat: number;
  },
): Promise<void> {
  const mapHasReachedExpectedCenter = (center: {
    lng: number;
    lat: number;
  }): boolean => {
    const map = globalThis.__mapPageE2EMap;

    if (map === undefined) {
      return false;
    }

    const actualCenter = map.getCenter();

    const longitudeDifference = Math.abs(actualCenter.lng - center.lng);

    const latitudeDifference = Math.abs(actualCenter.lat - center.lat);

    const longitudeMatches = longitudeDifference < 0.00001;

    const latitudeMatches = latitudeDifference < 0.00001;

    return longitudeMatches && latitudeMatches;
  };

  await page.waitForFunction(mapHasReachedExpectedCenter, expectedCenter);
}

/**
 * Moves the captured map to a park coordinate so its boundary can be inspected
 * in the rendered viewport.
 *
 * @param page - The Playwright page containing the captured map.
 * @param longitude - The longitude at the center of the inspected view.
 * @param latitude - The latitude at the center of the inspected view.
 * @returns `void` after MapLibre has painted the new view.
 */
export async function moveMapToBoundaryCoordinate(
  page: Page,
  longitude: number,
  latitude: number,
): Promise<void> {
  const moveMap = ({
    inspectedLatitude,
    inspectedLongitude,
  }: {
    inspectedLatitude: number;
    inspectedLongitude: number;
  }): void => {
    const map = globalThis.__mapPageE2EMap;

    if (map === undefined) {
      throw new Error('The MapLibre instance has not been captured');
    }

    map.jumpTo({
      center: [inspectedLongitude, inspectedLatitude],
      zoom: 8,
    });
  };

  await page.evaluate(moveMap, {
    inspectedLatitude: latitude,
    inspectedLongitude: longitude,
  });

  const renderSettlingDuration = 100;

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

    /**
     * Reads the serialized features from one required GeoJSON source.
     *
     * @param inspectedMap - The available MapLibre map instance.
     * @param sourceId - The required map source identifier.
     * @param unavailableMessage - The error used when the source is absent.
     * @returns The features currently stored in the source.
     */
    function readSourceFeatures(
      inspectedMap: Map,
      sourceId: string,
      unavailableMessage: string,
    ): MapState['boundaryFeatures'] {
      const source = inspectedMap.getSource<GeoJSONSource>(sourceId);

      if (source === undefined) {
        throw new Error(unavailableMessage);
      }

      const { data } = source.serialize();

      if (typeof data === 'string' || data.type !== 'FeatureCollection') {
        throw new Error(
          `Expected a GeoJSON feature collection for ${sourceId}`,
        );
      }

      return data.features;
    }

    const configuredCityLayerIds = ['label_city', 'label_city_capital'];

    const cityLayerIds = configuredCityLayerIds.filter((layerId) => {
      const cityLayerExists = layers.some(({ id }) => {
        const layerIdMatches = id === layerId;

        return layerIdMatches;
      });

      return cityLayerExists;
    });

    const configuredTownLayerIds = ['label_town'];

    const townLayerIds = configuredTownLayerIds.filter((layerId) => {
      const townLayerExists = layers.some(({ id }) => {
        const layerIdMatches = id === layerId;

        return layerIdMatches;
      });

      return townLayerExists;
    });

    const boundaryFeatures = readSourceFeatures(
      map,
      'national-park-boundaries',
      'The national-park boundary source is unavailable',
    );

    const temperatureFeatures = readSourceFeatures(
      map,
      'weather-points',
      'The temperature-point source is unavailable',
    );

    const temperatureLayers = layers.filter(({ id }) => {
      const isTemperatureLayer = id.startsWith('weather-points-');

      return isTemperatureLayer;
    });

    const temperatureLayerIds = temperatureLayers.map(({ id }) => id);

    const boundaryLayerIds = [
      'national-park-boundaries-fill',
      'national-park-boundaries-outline',
    ];

    const cityFeatureQuery = {
      layers: cityLayerIds,
    };

    const townFeatureQuery = {
      layers: townLayerIds,
    };

    const boundaryFeatureQuery = {
      layers: boundaryLayerIds,
    };

    const temperatureFeatureQuery = {
      layers: temperatureLayerIds,
    };

    const renderedCityFeatures = map.queryRenderedFeatures(cityFeatureQuery);

    const renderedTownFeatures = map.queryRenderedFeatures(townFeatureQuery);

    const renderedBoundaryFeatures =
      map.queryRenderedFeatures(boundaryFeatureQuery);

    const renderedTemperatureFeatures = map.queryRenderedFeatures(
      temperatureFeatureQuery,
    );

    const mapState: MapState = {
      center: map.getCenter(),
      zoom: map.getZoom(),
      bearing: map.getBearing(),
      pitch: map.getPitch(),
      styleLoaded: map.isStyleLoaded() === true,
      tilesLoaded: map.areTilesLoaded(),
      sources,
      layers,
      boundaryFeatures,
      temperatureFeatures,
      renderedBoundaryFeatures,
      renderedTemperatureFeatures,
      renderedCityFeatures,
      renderedTownFeatures,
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
