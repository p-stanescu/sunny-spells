import { useMemo } from 'react';
import { useWeatherDataCache } from '../../../weather-data/weather-data-cache/useWeatherDataCache.ts';

import { createTemperaturePointFeatureCollection } from './display-temperatures/createTemperaturePointFeatureCollection.ts';
import type { TemperaturePointFeatureCollection } from './display-temperatures/types/temperatureTypes.ts';

/** Keeps the same GeoJSON until the cached weather data changes. */
export function useTemperaturePointFeatureCollection():
  | TemperaturePointFeatureCollection
  | undefined {
  const { data: temperatureData } = useWeatherDataCache();

  const featureCollection = useMemo(():
    | TemperaturePointFeatureCollection
    | undefined => {
    if (temperatureData !== undefined) {
      const createdFeatureCollection =
        createTemperaturePointFeatureCollection(temperatureData);

      return createdFeatureCollection;
    } else {
      return undefined;
    }
  }, [temperatureData]);

  return featureCollection;
}
