import { useEffect } from 'react';
import { useWeatherDataCache } from '../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import { displayTemperaturePointsOnMap } from '../adapters/map-libre/temperatures/displayTemperaturePointsOnMap.ts';
import type { TemperaturePointMap } from '../adapters/map-libre/temperatures/types/temperatureRenderingTypes.ts';
import { createTemperaturePointFeatureCollection } from './display-temperatures/createTemperaturePointFeatureCollection.ts';

export function useDisplayTemperaturePoints(
  initializedMap: TemperaturePointMap | null,
): void {
  const { data: weatherData } = useWeatherDataCache();

  useEffect((): (() => void) | void => {
    if (initializedMap !== null && weatherData !== undefined) {
      const displayController = new AbortController();

      const temperaturePoints =
        createTemperaturePointFeatureCollection(weatherData);

      void displayTemperaturePointsOnMap(
        initializedMap,
        temperaturePoints,
        displayController.signal,
      );

      return (): void => {
        // Ignore pending image results when the weather or map changes, or the page unmounts.
        displayController.abort();
      };
    }
  }, [initializedMap, weatherData]);
}
