import { useMemo } from 'react';

import { createTemperaturePointFeatureCollection } from './createTemperaturePointFeatureCollection.ts';
import type {
  TemperatureData,
  TemperaturePointFeatureCollection,
} from './temperaturePointTypes.ts';

/**
 * Creates stable, display-ready temperature GeoJSON when data is present.
 *
 * @param temperatureData - The fetched readings, or `undefined` while
 * unavailable.
 * @returns A memoized temperature feature collection, or `undefined`.
 */
export function useTemperaturePointFeatureCollection(
  temperatureData: TemperatureData | undefined,
): TemperaturePointFeatureCollection | undefined {
  const featureCollection = useMemo(():
    | TemperaturePointFeatureCollection
    | undefined => {
    if (temperatureData === undefined) {
      return undefined;
    }

    const createdFeatureCollection =
      createTemperaturePointFeatureCollection(temperatureData);

    return createdFeatureCollection;
  }, [temperatureData]);

  return featureCollection;
}
