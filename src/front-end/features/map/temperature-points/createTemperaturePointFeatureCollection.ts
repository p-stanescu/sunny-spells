import { createTemperaturePointFeaturesForPark } from './createTemperaturePointFeaturesForPark.ts';
import type {
  TemperatureData,
  TemperaturePointFeatureCollection,
} from './temperaturePointTypes.ts';

/**
 * Flattens every park's temperature readings into one GeoJSON collection.
 *
 * @param temperatureData - Current temperature data grouped by national park.
 * @returns A feature collection containing every available temperature point.
 */
export function createTemperaturePointFeatureCollection(
  temperatureData: TemperatureData,
): TemperaturePointFeatureCollection {
  const { nationalParks } = temperatureData;

  const nationalParkList = Object.values(nationalParks);

  const temperaturePointFeatureGroups = nationalParkList.map(
    createTemperaturePointFeaturesForPark,
  );

  const temperaturePointFeatures = temperaturePointFeatureGroups.flat();

  const featureCollection: TemperaturePointFeatureCollection = {
    type: 'FeatureCollection',
    features: temperaturePointFeatures,
  };

  return featureCollection;
}
