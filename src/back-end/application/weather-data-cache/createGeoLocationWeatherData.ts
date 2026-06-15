import type { GeoLocationData } from '../geo-location-data/types/geoLocationDataTypes.ts';
import { createWeatherDataNationalParks } from './createWeatherDataNationalParks.ts';
import { createWeatherDataPointsFromGeoLocationPoints } from './createWeatherDataPointsFromGeoLocationPoints.ts';

import { extractGeoLocationPointsFromGeoLocationData } from './extractGeoLocationPointsFromGeoLocationData.1.ts';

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
    extractGeoLocationPointsFromGeoLocationData(geoLocationData);

  const weatherDataPoints = createWeatherDataPointsFromGeoLocationPoints({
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
