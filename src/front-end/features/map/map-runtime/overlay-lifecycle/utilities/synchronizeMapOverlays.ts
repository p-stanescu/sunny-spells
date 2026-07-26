import type { GeoLocationWeatherData } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { MapOverlaySynchronizationDependencies } from '../types/mapOverlayLifecycleTypes.ts';

/**
 * Initializes and updates the boundary and temperature overlays together for
 * one weather-data snapshot.
 *
 * @param map - The map instance whose overlay sources will be synchronized.
 * @param weatherData - The weather and national-park data to display.
 * @param dependencies - The independent overlay initialization and update operations.
 * @returns `void`; the supplied map is synchronized through injected operations.
 */
export function synchronizeMapOverlays<MapInstance>(
  map: MapInstance,
  weatherData: GeoLocationWeatherData,
  dependencies: MapOverlaySynchronizationDependencies<MapInstance>,
): void {
  const {
    initializeNationalParkBoundaryLayers,
    initializeWeatherPointLayers,
    updateNationalParkBoundarySource,
    updateWeatherPointSource,
  } = dependencies;

  initializeNationalParkBoundaryLayers(map);
  updateNationalParkBoundarySource(map, weatherData);
  initializeWeatherPointLayers(map);
  updateWeatherPointSource(map, weatherData);
}
