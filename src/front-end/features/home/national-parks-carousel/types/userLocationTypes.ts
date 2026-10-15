import type { GeographicCoordinate } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

export type UserLocationState =
  | {
      userLocationStatus: 'loading';
      coordinate: null;
      error: null;
    }
  | {
      userLocationStatus: 'success';
      coordinate: GeographicCoordinate;
      error: null;
    }
  | {
      userLocationStatus: 'error';
      coordinate: null;
      // Known failures are location error strings; caught exceptions may be any value.
      error: unknown;
    };
