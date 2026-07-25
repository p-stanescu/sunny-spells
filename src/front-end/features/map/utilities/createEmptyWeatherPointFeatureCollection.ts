import type { WeatherPointFeatureCollection } from '../types/mapGeoJsonTypes.ts';

export function createEmptyWeatherPointFeatureCollection(): WeatherPointFeatureCollection {
  const emptyWeatherPointFeatureCollection: WeatherPointFeatureCollection = {
    type: 'FeatureCollection',
    features: [],
  };

  return emptyWeatherPointFeatureCollection;
}
