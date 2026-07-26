import type { WeatherPointFeatureCollection } from '../types/weatherPointGeoJsonTypes.ts';

/**
 * Creates the empty GeoJSON value used before weather-point data is available.
 *
 * @returns A `WeatherPointFeatureCollection` with no features.
 */
export function createEmptyWeatherPointFeatureCollection(): WeatherPointFeatureCollection {
  const emptyWeatherPointFeatureCollection: WeatherPointFeatureCollection = {
    type: 'FeatureCollection',
    features: [],
  };

  return emptyWeatherPointFeatureCollection;
}
