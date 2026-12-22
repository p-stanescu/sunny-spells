import * as maplibregl from 'maplibre-gl';
import mapLibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import { logger } from '../../../../shared-utils/logger/createLogger.ts';
import { applyNationalParkBoundaries } from '../national-park-boundary/applyNationalParkBoundaries.ts';
import { applyMapLabelStyles } from './labels/applyMapLabelStyles.ts';
import { addMapControls } from './navigation/addMapControls.ts';
import { DEFAULT_MAP_VIEW } from './navigation/mapControlConfiguration.ts';
import { applyMapTemperatureMarkers } from './markers/applyMapTemperatureMarkers.ts';

import 'maplibre-gl/dist/maplibre-gl.css';

// Let Vite bundle the map's module worker and its shared dependencies.
maplibregl.setWorkerUrl(mapLibreWorkerUrl);

// MapLibre recommends prewarming in single-page apps so later map visits reuse the same workers.
maplibregl.prewarm();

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
    attributionControl: false,
    style: 'https://tiles.openfreemap.org/styles/liberty',
    bounds: DEFAULT_MAP_VIEW.bounds,
    fitBoundsOptions: { padding: DEFAULT_MAP_VIEW.padding },
  };

  const map = new maplibregl.Map(mapOptions);

  map.on('error', ({ error }): void => {
    logger.error('Unable to render the map', { error });
  });

  addMapControls(map);

  map.on('load', (): void => {
    applyMapLabelStyles(map);
    applyMapTemperatureMarkers(map);
    applyNationalParkBoundaries(map);
  });

  return map;
}
