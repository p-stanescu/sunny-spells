import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

export type NationalParkWithBoundary =
  GeoLocationWeatherData['nationalParks'][string] & {
    boundary: NonNullable<
      GeoLocationWeatherData['nationalParks'][string]['boundary']
    >;
  };

export function hasBoundary(
  park: GeoLocationWeatherData['nationalParks'][string],
): park is NationalParkWithBoundary {
  return park.boundary !== undefined;
}
