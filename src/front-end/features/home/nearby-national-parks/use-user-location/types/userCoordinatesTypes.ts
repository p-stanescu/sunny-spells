import type { GeographicCoordinate } from '../../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type {
  UserLocationError,
  UserLocationState,
} from './userLocationTypes.ts';

export type GetUserCoordinatesResult =
  | { status: 'success'; coordinate: GeographicCoordinate }
  | { status: 'error'; error: UserLocationError };

export type CoordinatesResolvedEvent = {
  type: 'coordinatesResolved';
  value: GetUserCoordinatesResult;
};

export type CoordinateTransitions = Record<
  UserLocationState['status'],
  Record<
    GetUserCoordinatesResult['status'],
    'currentState' | 'coordinatesResult'
  >
>;
