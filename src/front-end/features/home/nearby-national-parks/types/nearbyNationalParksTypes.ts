import type { StatusCardProps } from '../../../../components/molecules/status-card/types/StatusCardProps.ts';
import type { NearbyNationalParkPoint } from '../find-nearby-national-park-points/types/findNearbyNationalParkPointsTypes.ts';

type NearbyNationalParksError =
  | 'location-permission-denied'
  | 'location-unavailable'
  | 'nearby-parks-unavailable';

export type NearbyNationalParksStatusTypes = Record<
  NearbyNationalParksError | 'loading',
  StatusCardProps
>;

export type NearbyNationalParksState =
  | { status: 'loading'; statusCardProps: StatusCardProps }
  | {
      status: 'error';
      error: NearbyNationalParksError;
      statusCardProps: StatusCardProps;
    }
  | {
      status: 'success';
      nearbyNationalParkPoints: ReadonlyArray<NearbyNationalParkPoint>;
    };
