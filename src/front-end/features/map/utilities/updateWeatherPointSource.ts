import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import {
  createWeatherPointFeatureCollection,
  type WeatherPointFeatureCollection,
} from './createWeatherPointFeatureCollection.ts';

type WeatherPointSource = {
  setData(data: WeatherPointFeatureCollection): unknown;
};

export function updateWeatherPointSource({
  source,
  weatherData,
}: {
  source: WeatherPointSource | undefined;
  weatherData: GeoLocationWeatherData;
}): void {
  const weatherPointFeatureCollection =
    createWeatherPointFeatureCollection(weatherData);

  if (!source) {
    return;
  }

  source.setData(weatherPointFeatureCollection);
}
