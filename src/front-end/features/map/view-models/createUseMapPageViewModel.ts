import { useRef } from 'react';

import type {
  MapPageViewModel,
  MapPageViewModelDependencies,
} from '../types/mapViewModelTypes.ts';

export function createUseMapPageViewModel({
  useWeatherDataCache,
  useMapViewModel,
}: MapPageViewModelDependencies): () => MapPageViewModel {
  return function useMapPageViewModel(): MapPageViewModel {
    const mapContainerRef = useRef<HTMLDivElement>(null);

    const { data: weatherData } = useWeatherDataCache();

    useMapViewModel({
      mapContainerRef,
      weatherData,
    });

    return {
      mapContainerRef,
      mapAriaLabel: 'Interactive map of UK national parks',
    };
  };
}
