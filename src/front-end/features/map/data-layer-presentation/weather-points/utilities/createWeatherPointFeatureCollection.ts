import type { GeoLocationWeatherData } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { WeatherPointFeatureCollection } from '../types/weatherPointGeoJsonTypes.ts';
import { createWeatherPointFeaturesForPark } from './createWeatherPointFeaturesForPark.ts';

/**
 * Flattens every national park's weather points into the GeoJSON collection
 * consumed by the weather-point map source.
 *
 * @param weatherData - The current cached weather data for all national parks.
 * @returns A `WeatherPointFeatureCollection` containing every weather point.
 */
export function createWeatherPointFeatureCollection(
  weatherData: GeoLocationWeatherData,
): WeatherPointFeatureCollection {
  const { nationalParks } = weatherData;

  const nationalParkList = Object.values(nationalParks);

  const weatherPointFeatures = nationalParkList.flatMap(
    createWeatherPointFeaturesForPark,
  );

  const weatherPointFeatureCollection: WeatherPointFeatureCollection = {
    type: 'FeatureCollection',
    features: weatherPointFeatures,
  };

  return weatherPointFeatureCollection;
}
