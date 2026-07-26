import type { UpdateWeatherPointSourceParameters } from '../types/weatherPointGeoJsonTypes.ts';
import { createWeatherPointFeatureCollection } from './createWeatherPointFeatureCollection.ts';

/**
 * Transforms current weather data into weather-point GeoJSON and writes it to
 * the available map source.
 *
 * @param parameters - The optional source and current weather data.
 * @returns `void`; the source is updated when it exists.
 */
export function updateWeatherPointSource({
  source,
  weatherData,
}: UpdateWeatherPointSourceParameters): void {
  const weatherPointFeatureCollection =
    createWeatherPointFeatureCollection(weatherData);

  const weatherPointSourceIsUnavailable = source === undefined;

  if (weatherPointSourceIsUnavailable) {
    return;
  }

  source.setData(weatherPointFeatureCollection);
}
