import type { NearestParkPoint } from '../../../../features/home/national-parks-carousel/find-nearest-park-points/types/findNearestParkPointsTypes.ts';

export type NationalParksCarouselProps = {
  className: string;
  nearestParkPoints: ReadonlyArray<NearestParkPoint>;
  ariaLabel: string;
};
