import type { GeoLocationWeatherData } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { MapDataLayerOperations } from '../types/mapDataLayerLifecycleTypes.ts';

/**
 * Initializes and updates the boundary and temperature data layers together for
 * one weather-data snapshot.
 *
 * @param map - The map instance whose data-layer sources will be synchronized.
 * @param weatherData - The weather and national-park data to display.
 * @param operations - The independent data-layer initialization and update operations.
 * @returns `void`; the supplied map is synchronized through injected operations.
 */
export function synchronizeMapDataLayers<MapInstance>(
  map: MapInstance,
  weatherData: GeoLocationWeatherData,
  operations: MapDataLayerOperations<MapInstance>,
): void {
  const {
    initializeNationalParkBoundaryLayers,
    initializeWeatherPointLayers,
    updateNationalParkBoundarySource,
    updateWeatherPointSource,
  } = operations;

  initializeNationalParkBoundaryLayers(map);
  updateNationalParkBoundarySource(map, weatherData);
  initializeWeatherPointLayers(map);
  updateWeatherPointSource(map, weatherData);
}
