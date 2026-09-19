import type { GeographicCoordinate } from '../../../../application/geo-location-data/types/geoLocationDataTypes.ts';

export type GetCurrentTemperatureByCoordinatesArgs = {
  readonly coordinates: GeographicCoordinate;
};
