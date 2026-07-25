import { useWeatherDataCache } from '../../home/nearby-parks/hooks/useWeatherDataCache.ts';
import { mapLibreMapViewModelDependencies } from '../adapters/mapLibreMapViewModelDependencies.ts';
import { createUseMapPageViewModel } from '../view-models/createUseMapPageViewModel.ts';
import { createUseMapViewModel } from '../view-models/createUseMapViewModel.ts';

const useMapViewModel = createUseMapViewModel(mapLibreMapViewModelDependencies);

const mapPageViewModelDependencies = {
  useMapViewModel,
  useWeatherDataCache,
};

export const useMapPageViewModel = createUseMapPageViewModel(
  mapPageViewModelDependencies,
);
