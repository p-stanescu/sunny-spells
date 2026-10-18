import { useMemo } from 'react';
import { useWeatherDataCache } from '../../../weather-data/weather-data-cache/useWeatherDataCache.ts';

import { createTemperaturePointFeatureCollection } from './display-temperatures/createTemperaturePointFeatureCollection.ts';
import type { TemperaturePointFeatureCollection } from './display-temperatures/types/temperatureTypes.ts';

/**
 * Fetches weather data and creates stable temperature GeoJSON when available.
 *
 * @returns A memoized temperature feature collection, or `undefined`.
 */
export function useTemperaturePointFeatureCollection():
  | TemperaturePointFeatureCollection
  | undefined {
  const { data: temperatureData } = useWeatherDataCache();

  const featureCollection = useMemo(():
    | TemperaturePointFeatureCollection
    | undefined => {
    if (temperatureData) {
      const createdFeatureCollection =
        createTemperaturePointFeatureCollection(temperatureData);

      return createdFeatureCollection;
    } else {
      return undefined;
    }
  }, [temperatureData]);

  return featureCollection;
}
