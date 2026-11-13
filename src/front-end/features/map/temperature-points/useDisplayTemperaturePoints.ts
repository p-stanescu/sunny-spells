import { useEffect } from 'react';
import type { WeatherDataNationalParks } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { logger } from '../../../../logger-utils/createLogger.ts';
import { useWeatherDataCache } from '../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import { createTemperaturePointFeatureCollection } from './display-temperatures/createTemperaturePointFeatureCollection.ts';
import type { TemperatureDisplay } from './types/temperatureDisplayTypes.ts';

async function displayTemperatures(
  map: TemperatureDisplay,
  nationalParks: WeatherDataNationalParks,
): Promise<void> {
  const temperaturePoints =
    createTemperaturePointFeatureCollection(nationalParks);

  const displayResult = await map.displayTemperaturePoints(temperaturePoints);

  if (displayResult.ok === false) {
    logger.error('Unable to display map temperatures', {
      error: displayResult.error,
    });
  }
}

export function useDisplayTemperaturePoints(
  initializedMap: TemperatureDisplay | null,
): void {
  const { data: weatherData } = useWeatherDataCache();

  useEffect((): void => {
    const shouldDisplayTemperatures =
      initializedMap !== null && weatherData !== undefined;

    if (shouldDisplayTemperatures === true) {
      void displayTemperatures(initializedMap, weatherData.nationalParks);
    }
  }, [initializedMap, weatherData]);
}
