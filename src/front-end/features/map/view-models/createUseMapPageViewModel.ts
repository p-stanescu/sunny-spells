import { useRef } from 'react';

import type {
  MapPageViewModel,
  MapPageViewModelDependencies,
} from '../types/mapViewModelTypes.ts';

/**
 * Creates the page-level view-model hook from injected weather and map hooks.
 *
 * @param dependencies - The hooks that provide weather data and map behavior.
 * @returns A hook with return type `MapPageViewModel`.
 */
export function createUseMapPageViewModel({
  useWeatherDataCache,
  useMapViewModel,
}: MapPageViewModelDependencies): () => MapPageViewModel {
  /**
   * Connects cached weather data to the map view model and exposes only the
   * presentation values required by `MapPage`.
   *
   * @returns A `MapPageViewModel` containing the container ref and ARIA label.
   */
  const useMapPageViewModel = (): MapPageViewModel => {
    const mapContainerRef = useRef<HTMLDivElement>(null);

    const { data: weatherData } = useWeatherDataCache();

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
