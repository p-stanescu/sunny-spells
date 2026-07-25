import type maplibregl from 'maplibre-gl';

import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { createWeatherPointFeatureCollection } from './createWeatherPointFeatureCollection.ts';

const WEATHER_POINTS_SOURCE_ID = 'weather-points';

export function updateWeatherPointSource({
  map,
  weatherData,
}: {
  map: maplibregl.Map;
  weatherData: GeoLocationWeatherData;
}): void {
  const weatherPointFeatureCollection =
    createWeatherPointFeatureCollection(weatherData);

  const source = map.getSource(WEATHER_POINTS_SOURCE_ID) as
    | maplibregl.GeoJSONSource
    | undefined;

  if (!source) {
    return;
  }

  source.setData(weatherPointFeatureCollection);
}
