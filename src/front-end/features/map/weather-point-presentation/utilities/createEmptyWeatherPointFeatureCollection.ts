import type { WeatherPointFeatureCollection } from '../types/weatherPointGeoJsonTypes.ts';

export function createEmptyWeatherPointFeatureCollection(): WeatherPointFeatureCollection {
  const emptyWeatherPointFeatureCollection: WeatherPointFeatureCollection = {
    type: 'FeatureCollection',
    features: [],
  };

  return emptyWeatherPointFeatureCollection;
}
