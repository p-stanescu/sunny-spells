import { useRef } from 'react';

import type {
  MapPageViewModel,
  MapPageViewModelDependencies,
} from '../types/mapViewModelTypes.ts';

export function createUseMapPageViewModel({
  useWeatherDataCache,
  useMapViewModel,
}: MapPageViewModelDependencies): () => MapPageViewModel {
  const useMapPageViewModel = (): MapPageViewModel => {
    const mapContainerRef = useRef<HTMLDivElement>(null);

    const weatherDataCacheResult = useWeatherDataCache();

    const { data: weatherData } = weatherDataCacheResult;

    const mapViewModelParameters = {
      mapContainerRef,
      weatherData,
    };

    useMapViewModel(mapViewModelParameters);

    const mapPageViewModel: MapPageViewModel = {
      mapContainerRef,
      mapAriaLabel: 'Interactive map of UK national parks',
    };

    return mapPageViewModel;
  };

  return useMapPageViewModel;
}
