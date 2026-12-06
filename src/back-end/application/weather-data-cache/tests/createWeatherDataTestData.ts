import { geoLocationData } from '../../geo-location-data/geoLocationData.ts';
import { extractGeoLocationPoints } from '../extractGeoLocationPoints.ts';
import { createWeatherData } from '../createWeatherData.ts';
import type { GeoLocationWeatherData } from '../types/weatherDataCacheTypes.ts';

export function createWeatherDataTestData(
  generatedAt = '2026-06-14T12:00:00.000Z',
): GeoLocationWeatherData {
  const geoLocationPoints = extractGeoLocationPoints(geoLocationData);

  const temperatures = geoLocationPoints.map(() => 14.1);

  const weatherDataResult = createWeatherData({
    geoLocationData,
    temperatures,
    generatedAt,
  });

  if (weatherDataResult.ok === false) {
    throw weatherDataResult.error;
  }

  const weatherData = weatherDataResult.value;

  return weatherData;
}
