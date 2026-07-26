import type { MapOverlayInitializationDependencies } from '../types/mapOverlayLifecycleTypes.ts';

/**
 * Initializes the boundary and temperature layer groups as one map overlay
 * lifecycle operation.
 *
 * @param map - The map instance that will contain both overlay layer groups.
 * @param dependencies - The independent boundary and temperature initializers.
 * @returns `void`; the injected operations initialize the supplied map.
 */
export function initializeMapOverlays<MapInstance>(
  map: MapInstance,
  dependencies: MapOverlayInitializationDependencies<MapInstance>,
): void {
  const { initializeNationalParkBoundaryLayers, initializeWeatherPointLayers } =
    dependencies;

  initializeNationalParkBoundaryLayers(map);
  initializeWeatherPointLayers(map);
}
