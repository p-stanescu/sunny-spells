import { useEffect } from 'react';
import { useWeatherDataCache } from '../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import { displayTemperaturePointsOnMap } from './displayTemperaturePointsOnMap.ts';
import type { TemperaturePointMap } from './types/temperatureRenderingTypes.ts';

export function useDisplayTemperaturePoints(
  initializedMap: TemperaturePointMap | null,
): void {
  const { data: weatherData } = useWeatherDataCache();

  useEffect((): void => {
    if (initializedMap !== null && weatherData !== undefined) {
      void displayTemperaturePointsOnMap(
        initializedMap,
        weatherData.nationalParks,
      );
    }
  }, [initializedMap, weatherData]);
}
