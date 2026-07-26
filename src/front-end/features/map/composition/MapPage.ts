import { useWeatherDataCache } from '../../home/nearby-parks/hooks/useWeatherDataCache.ts';
import { createMapPageContainer } from '../containers/createMapPageContainer.ts';
import { mapLibreMapViewModelDependencies } from '../map-runtime/adapters/mapLibreMapViewModelDependencies.ts';
import { createMapContainer } from '../map-runtime/containers/createMapContainer.ts';
import { createUseMapViewModel } from '../map-runtime/view-models/createUseMapViewModel.ts';

/**
 * Configured map view-model hook bound to the concrete MapLibre adapter.
 *
 * @param parameters - The current map container ref and optional weather data.
 * @returns `void`; the hook coordinates map lifecycle and presentation effects.
 */
const useMapViewModel = createUseMapViewModel(mapLibreMapViewModelDependencies);

/**
 * Configured map container that owns only the map view model.
 *
 * @param properties - The current optional national-park weather data.
 * @returns A `ReactElement` containing the map presentation.
 */
const MapContainer = createMapContainer({ useMapViewModel });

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
