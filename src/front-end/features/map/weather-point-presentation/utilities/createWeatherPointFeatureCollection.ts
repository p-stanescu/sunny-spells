import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { WeatherPointFeatureCollection } from '../types/weatherPointGeoJsonTypes.ts';
import { createWeatherPointFeaturesForPark } from './createWeatherPointFeaturesForPark.ts';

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
