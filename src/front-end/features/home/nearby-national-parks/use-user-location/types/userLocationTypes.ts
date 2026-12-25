import type { GeographicCoordinate } from '../../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

export type UserLocationError =
  'location-permission-denied' | 'location-unavailable';

export type UserLocationResult =
  | { status: 'success'; coordinate: GeographicCoordinate }
  | { status: 'error'; error: UserLocationError };

export type UserLocationState = { status: 'loading' } | UserLocationResult;
