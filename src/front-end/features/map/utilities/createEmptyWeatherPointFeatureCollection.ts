import type { WeatherPointFeatureCollection } from './createWeatherPointFeatureCollection.ts';

export function createEmptyWeatherPointFeatureCollection(): WeatherPointFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: [],
  };
}
