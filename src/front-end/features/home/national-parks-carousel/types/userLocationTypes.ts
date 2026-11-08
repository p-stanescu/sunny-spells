import type { GeographicCoordinate } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

export type UserLocationSupportError = 'location-unavailable';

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
      error: unknown;
    };
