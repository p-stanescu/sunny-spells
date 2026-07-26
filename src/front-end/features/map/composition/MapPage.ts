import { useWeatherDataCache } from '../../home/nearby-parks/hooks/useWeatherDataCache.ts';
import { createMapPageContainer } from '../containers/createMapPageContainer.ts';
import { mapLibreDataLayerLifecycleAdapter } from '../map-runtime/adapters/map-libre/mapLibreDataLayerLifecycleAdapter.ts';
import { mapLibreMapLifecycleAdapter } from '../map-runtime/adapters/map-libre/mapLibreMapLifecycleAdapter.ts';
import { createMapContainer } from '../map-runtime/containers/createMapContainer.ts';
import { createUseMapDataLayerLifecycle } from '../map-runtime/data-layer-lifecycle/view-models/createUseMapDataLayerLifecycle.ts';
import { createUseMapViewModel } from '../map-runtime/map-lifecycle/view-models/createUseMapViewModel.ts';

/**
 * Configured map lifecycle view-model hook bound to the concrete MapLibre
 * adapter.
 *
 * @param parameters - The current map container reference.
 * @returns The stable reference containing the current map instance.
 */
const useMapViewModel = createUseMapViewModel(mapLibreMapLifecycleAdapter);

/**
 * Configured data-layer lifecycle hook bound to the concrete MapLibre adapter.
 *
 * @param parameters - The current map-instance ref and optional weather data.
 * @returns `void`; the hook coordinates both application data-layer groups.
 */
const useMapDataLayerLifecycle = createUseMapDataLayerLifecycle(
  mapLibreDataLayerLifecycleAdapter,
);

/**
 * Configured map container that composes the independent map and data-layer
 * lifecycle models.
 *
 * @param properties - The current optional national-park weather data.
 * @returns A `ReactElement` containing the map presentation.
 */
const MapContainer = createMapContainer({
  useMapDataLayerLifecycle,
  useMapViewModel,
});

/**
 * Configured route component that owns the weather-data model and composes the
 * independent map container beneath it.
 *
 * @returns A `ReactElement` containing the complete map page.
 */
export const MapPage = createMapPageContainer({
  MapContainer,
  useWeatherDataCache,
});
