import type { StatusCardProps } from '../../../../components/molecules/status-card/types/StatusCardProps.ts';
import type { NearestParkPoint } from '../find-nearest-park-points/types/findNearestParkPointsTypes.ts';

export type NearbyNationalParksError =
  | 'location-permission-not-granted'
  | 'location-unavailable'
  | 'nearby-parks-unavailable';

export type NearbyNationalParksStatusTypes = Record<
  NearbyNationalParksError | 'loading',
  StatusCardProps
>;

export type NearbyNationalParksState =
  | { status: 'loading' }
  | {
      status: 'error';
      error: NearbyNationalParksError;
    }
  | {
      status: 'success';
      nearestParkPoints: ReadonlyArray<NearestParkPoint>;
    };
