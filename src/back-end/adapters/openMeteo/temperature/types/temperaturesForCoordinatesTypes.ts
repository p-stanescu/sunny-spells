import type { GeographicCoordinate } from '../../../../application/geo-location-data/types/geoLocationDataTypes.ts';

/**
Coordinates supplied by the  createWeatherDataCache use case for
temperature retrieval.

Their order defines the required order of the returned temperatures.
*/
export type GetTemperaturesForCoordinatesArgs = {
  readonly coordinates: readonly GeographicCoordinate[];
};
