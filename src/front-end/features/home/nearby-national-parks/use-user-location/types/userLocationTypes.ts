import type { PermissionChangedEvent } from './locationPermissionTypes.ts';
import type {
  CoordinatesResolvedEvent,
  GetUserCoordinatesResult,
} from './userCoordinatesTypes.ts';

export type UserLocationError =
  'location-permission-denied' | 'location-unavailable';

export type UserLocationState =
  { status: 'loading' } | GetUserCoordinatesResult;

export type UserLocationEvent =
  PermissionChangedEvent | CoordinatesResolvedEvent;
