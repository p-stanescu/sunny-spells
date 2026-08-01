import { createTemperaturePointFeature } from './createTemperaturePointFeature.ts';
import type {
  TemperatureDataNationalPark,
  TemperaturePointFeature,
} from './temperaturePointTypes.ts';

/**
 * Converts every reading in one park into temperature-point features.
 *
 * @param nationalPark - The park name and its temperature readings.
 * @returns The temperature features belonging to the supplied park.
 */
export function createTemperaturePointFeaturesForPark(
  nationalPark: TemperatureDataNationalPark,
): TemperaturePointFeature[] {
  const { name: parkName, points } = nationalPark;

  const temperaturePointFeatures: TemperaturePointFeature[] = [];

  for (const temperatureDataPoint of points) {
    const temperaturePointFeature = createTemperaturePointFeature(
      parkName,
      temperatureDataPoint,
    );

    temperaturePointFeatures.push(temperaturePointFeature);
  }

  return temperaturePointFeatures;
}
