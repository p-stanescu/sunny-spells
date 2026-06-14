import type { GeographicCoordinate } from '../../../application/geo-location-data/types/geoLocationDataTypes.ts';

export type GetCurrentTemperaturesForCoordinatesArgs = {
  readonly coordinates: readonly GeographicCoordinate[];
};
