import { geoLocationData } from '../back-end/application/geo-location-data/geoLocationData.ts';
import { extractGeoLocationPoints } from '../back-end/application/weather-data-cache/extractGeoLocationPoints.ts';
import { createWeatherData } from '../back-end/application/weather-data-cache/createWeatherData.ts';
import type { GeoLocationWeatherData } from '../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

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
