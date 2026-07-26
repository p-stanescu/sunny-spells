import type { MapDataLayerInitializationOperations } from '../types/mapDataLayerLifecycleTypes.ts';

/**
 * Initializes the boundary and temperature layer groups as one map data-layer
 * lifecycle operation.
 *
 * @param map - The map instance that will contain both data-layer groups.
 * @param operations - The independent boundary and temperature initializers.
 * @returns `void`; the injected operations initialize the supplied map.
 */
export function initializeMapDataLayers<MapInstance>(
  map: MapInstance,
  operations: MapDataLayerInitializationOperations<MapInstance>,
): void {
  const { initializeNationalParkBoundaryLayers, initializeWeatherPointLayers } =
    operations;

  initializeNationalParkBoundaryLayers(map);
  initializeWeatherPointLayers(map);
}
