import type { GeographicCoordinate } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

export type UserLocationState = {
  userLocationStatus: 'loading' | 'success' | 'error';
  coordinate: GeographicCoordinate | null;
  /*
    Known failures use 'location-permission-not-granted' or 'location-unavailable'.
    Caught exceptions keep their original unknown value, so TypeScript treats
    this union as unknown.
  */
  error: 'location-permission-not-granted' | 'location-unavailable' | unknown;
};
