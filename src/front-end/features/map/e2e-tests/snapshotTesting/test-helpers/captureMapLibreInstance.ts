import { expect, type Page } from '@playwright/test';
import type { MapCaptureDetails } from '../types/mapCaptureTypes.ts';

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
