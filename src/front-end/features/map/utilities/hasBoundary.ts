import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { NationalParkWithBoundary } from '../types/mapGeoJsonTypes.ts';

export function hasBoundary(
  park: GeoLocationWeatherData['nationalParks'][string],
): park is NationalParkWithBoundary {
  return park.boundary !== undefined;
}
