import type { UserLocationState } from './userLocationTypes.ts';

export type PermissionChangedEvent = {
  type: 'permissionChanged';
  value: PermissionState;
};

export type PermissionTransitions = Record<
  UserLocationState['status'],
  Record<
    PermissionState,
    'currentState' | 'loadingUserLocation' | 'permissionDenied'
  >
>;
