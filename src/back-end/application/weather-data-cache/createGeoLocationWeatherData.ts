import type { GeoLocationData } from '../geo-location-data/types/geoLocationDataTypes.ts';
import { createWeatherDataNationalParks } from './createWeatherDataNationalParks.ts';
import { createWeatherDataPoints } from './createWeatherDataPoints.ts';

import { extractGeoLocationPoints } from './extractGeoLocationPoints.ts';

import type { GeoLocationWeatherData } from './types/weatherDataCacheTypes.ts';

export function createGeoLocationWeatherData({
  geoLocationData,
  currentTemperatures,
  generatedAt,
}: {
  readonly geoLocationData: GeoLocationData;
  readonly currentTemperatures: readonly number[];
  readonly generatedAt: string;
}): GeoLocationWeatherData {
  const geoLocationPoints =
    extractGeoLocationPoints(geoLocationData);

  const weatherDataPoints = createWeatherDataPoints({
    geoLocationPoints,
    currentTemperatures,
  });

  const nationalParks = createWeatherDataNationalParks({
    geoLocationData,
    weatherDataPoints,
  });

  const geoLocationWeatherData = {
    generatedAt,
    nationalParks,
  };

  return geoLocationWeatherData;
}
