import type { WeatherPointFeatureCollection } from '../types/mapGeoJsonTypes.ts';

export function createEmptyWeatherPointFeatureCollection(): WeatherPointFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: [],
  };
}
