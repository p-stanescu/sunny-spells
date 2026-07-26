import type { WeatherDataNationalPark } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { WeatherPointFeature } from '../types/weatherPointGeoJsonTypes.ts';
import { createWeatherPointFeature } from './createWeatherPointFeature.ts';

/**
 * Converts every weather point in one national park into display-ready GeoJSON
 * features carrying the park name.
 *
 * @param park - The national park and weather points to transform.
 * @returns A read-only array of `WeatherPointFeature` values for the park.
 */
export function createWeatherPointFeaturesForPark(
  park: WeatherDataNationalPark,
): ReadonlyArray<WeatherPointFeature> {
  const { name: parkName, points } = park;

  /**
   * Adds the enclosing park name while converting one weather point.
   *
   * @param point - One weather point belonging to the enclosing park.
   * @returns A `WeatherPointFeature` ready for the park's feature array.
   */
  const createFeatureForPoint = (
    point: WeatherDataNationalPark['points'][number],
  ): WeatherPointFeature => {
    const weatherPointFeature = createWeatherPointFeature(parkName, point);

    return weatherPointFeature;
  };

  const parkWeatherPointFeatures = points.map(createFeatureForPoint);

  return parkWeatherPointFeatures;
}
