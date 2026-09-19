import type { GeographicCoordinate } from '../../../../application/geo-location-data/types/geoLocationDataTypes.ts';

/** Coordinates whose temperatures should be retrieved, in response order. */
export type GetTemperaturesForCoordinatesArgs = {
  readonly coordinates: readonly GeographicCoordinate[];
};
