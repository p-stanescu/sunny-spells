import type { WeatherDataNationalPark } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { WeatherPointFeature } from '../types/weatherPointGeoJsonTypes.ts';
import { createWeatherPointFeature } from './createWeatherPointFeature.ts';

export function createWeatherPointFeaturesForPark(
  park: WeatherDataNationalPark,
): ReadonlyArray<WeatherPointFeature> {
  const { name: parkName, points } = park;

  const createFeatureForPoint = (
    point: WeatherDataNationalPark['points'][number],
  ): WeatherPointFeature => {
    const weatherPointFeature = createWeatherPointFeature(parkName, point);

    return weatherPointFeature;
  };

  const parkWeatherPointFeatures = points.map(createFeatureForPoint);

  return parkWeatherPointFeatures;
}
