import type { UpdateWeatherPointSourceParameters } from '../types/weatherPointGeoJsonTypes.ts';
import { createWeatherPointFeatureCollection } from './createWeatherPointFeatureCollection.ts';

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
