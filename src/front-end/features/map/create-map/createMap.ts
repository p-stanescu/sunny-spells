import * as maplibregl from 'maplibre-gl';
import mapLibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import { logger } from '../../../../logger-utils/createLogger.ts';
import { applyMapLabelStyles } from './labels/applyMapLabelStyles.ts';
import { addMapControls } from './navigation/addMapControls.ts';
import { applyMapTemperatureMarkers } from './markers/applyMapTemperatureMarkers.ts';

import 'maplibre-gl/dist/maplibre-gl.css';

// Let Vite bundle the map's module worker and its shared dependencies.
maplibregl.setWorkerUrl(mapLibreWorkerUrl);

/**
 * Constructs and configures the `maplibregl.Map` instance for the map feature.
 * The constructor receives the React-owned container div and the initial map
 * configuration, then starts loading the style asynchronously.
 *
 * @param mapContainer - The div where MapLibre appends its canvas and internal
 * DOM elements.
 * @returns The newly constructed map instance; its style may still be loading.
 */
export function createMap(mapContainer: HTMLDivElement): maplibregl.Map {
  const mapOptions: maplibregl.MapOptions = {
    container: mapContainer,
    style: 'https://tiles.openfreemap.org/styles/liberty',
    bounds: [
      [-6.5, 49.8],
      [2, 61],
    ],
    fitBoundsOptions: { padding: 16 },
  };

  const map = new maplibregl.Map(mapOptions);

  // Let opted-in browser tests inspect canvas rendering through MapLibre's API.
  if (import.meta.env.DEV && globalThis.__mapPageE2EEnabled === true) {
    globalThis.__mapPageE2EMap = map;
    map.on('remove', () => {
      if (globalThis.__mapPageE2EMap === map) {
        globalThis.__mapPageE2EMap = undefined;
      }
    });
  }

  map.on('error', ({ error }): void => {
    logger.error('Unable to render the map', { error });
  });

  addMapControls(map);

  map.on('load', (): void => {
    applyMapLabelStyles(map);
    applyMapTemperatureMarkers(map);
  });

  return map;
}
