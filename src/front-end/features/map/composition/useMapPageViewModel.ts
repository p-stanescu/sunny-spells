import { useWeatherDataCache } from '../../home/nearby-parks/hooks/useWeatherDataCache.ts';
import { mapLibreMapViewModelDependencies } from '../adapters/mapLibreMapViewModelDependencies.ts';
import { createUseMapPageViewModel } from '../view-models/createUseMapPageViewModel.ts';
import { createUseMapViewModel } from '../view-models/createUseMapViewModel.ts';

/**
 * Configured map view-model hook bound to the concrete MapLibre adapter.
 *
 * @param parameters - The current map container ref and optional weather data.
 * @returns `void`; the hook coordinates map lifecycle and presentation effects.
 */
const useMapViewModel = createUseMapViewModel(mapLibreMapViewModelDependencies);

const mapPageViewModelDependencies = {
  useMapViewModel,
  useWeatherDataCache,
};

/**
 * Configured page view-model hook used by the map presentation component.
 *
 * @returns A `MapPageViewModel` containing presentation-ready map attributes.
 */
export const useMapPageViewModel = createUseMapPageViewModel(
  mapPageViewModelDependencies,
);
