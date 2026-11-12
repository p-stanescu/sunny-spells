import { useEffect } from 'react';
import { logger } from '../../../../logger-utils/createLogger.ts';
import { useWeatherDataCache } from '../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import { createTemperaturePointFeatureCollection } from './display-temperatures/createTemperaturePointFeatureCollection.ts';
import type { TemperatureData } from './display-temperatures/types/temperatureTypes.ts';
import type { TemperatureDisplay } from './types/temperatureDisplayTypes.ts';

async function displayTemperatures(
  map: TemperatureDisplay,
  weatherData: TemperatureData,
): Promise<void> {
  const temperaturePoints =
    createTemperaturePointFeatureCollection(weatherData);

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
      void displayTemperatures(initializedMap, weatherData);
    }
  }, [initializedMap, weatherData]);
}
