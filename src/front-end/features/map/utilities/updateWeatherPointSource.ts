import type {
  UpdateMapSourceParameters,
  WeatherPointFeatureCollection,
} from '../types/mapGeoJsonTypes.ts';
import { createWeatherPointFeatureCollection } from './createWeatherPointFeatureCollection.ts';

export function updateWeatherPointSource({
  source,
  weatherData,
}: UpdateMapSourceParameters<WeatherPointFeatureCollection>): void {
  const weatherPointFeatureCollection =
    createWeatherPointFeatureCollection(weatherData);

  if (!source) {
    return;
  }

  source.setData(weatherPointFeatureCollection);
}
