import type { GeographicCoordinate } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

export type DeviceLocationUnsupportedError = 'device-location-unsupported';

export type LocationPermissionNotGrantedError =
  'location-permission-not-granted';

export type UserCoordinatesFetchError = 'user-coordinates-fetch-failed';

export type UserLocationError =
  | DeviceLocationUnsupportedError
  | LocationPermissionNotGrantedError
  | UserCoordinatesFetchError;

export type UserLocationState =
  | {
      coordinate: null;
      isLoadingUserLocation: true;
      isUserLocationError: null;
    }
  | {
      coordinate: null;
      isLoadingUserLocation: false;
      isUserLocationError: UserLocationError;
    }
  | {
      coordinate: GeographicCoordinate;
      isLoadingUserLocation: false;
      isUserLocationError: null;
    };
