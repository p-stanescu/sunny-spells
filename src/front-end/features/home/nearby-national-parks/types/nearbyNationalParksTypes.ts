import type { StatusCardProps } from '../../../../components/molecules/status-card/types/StatusCardProps.ts';
import type { NearbyNationalParkPoint } from '../find-nearby-national-park-points/types/findNearbyNationalParkPointsTypes.ts';
import type { UserLocationError } from '../use-user-location/types/userLocationTypes.ts';

type NearbyNationalParksError = UserLocationError | 'nearby-parks-unavailable';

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
