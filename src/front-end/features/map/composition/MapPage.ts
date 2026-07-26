import { useWeatherDataCache } from '../../home/nearby-parks/hooks/useWeatherDataCache.ts';
import { createMapPageContainer } from '../containers/createMapPageContainer.ts';
import { mapLibreMapAdapter } from '../map-runtime/adapters/mapLibreMapAdapter.ts';
import { createMapContainer } from '../map-runtime/containers/createMapContainer.ts';
import { createUseMapOverlayLifecycle } from '../map-runtime/overlay-lifecycle/view-models/createUseMapOverlayLifecycle.ts';
import { createUseMapViewModel } from '../map-runtime/view-models/createUseMapViewModel.ts';

/**
 * Configured map lifecycle view-model hook bound to the concrete MapLibre
 * adapter.
 *
 * @param parameters - The current map container reference.
 * @returns The stable reference containing the current map instance.
 */
const useMapViewModel = createUseMapViewModel(mapLibreMapAdapter);

/**
 * Configured overlay lifecycle hook bound to the concrete MapLibre adapter.
 *
 * @param parameters - The current map-instance ref and optional weather data.
 * @returns `void`; the hook coordinates both map overlay groups.
 */
const useMapOverlayLifecycle = createUseMapOverlayLifecycle(mapLibreMapAdapter);

/**
 * Configured map container that composes the independent map and overlay
 * lifecycle models.
 *
 * @param properties - The current optional national-park weather data.
 * @returns A `ReactElement` containing the map presentation.
 */
const MapContainer = createMapContainer({
  useMapOverlayLifecycle,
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
