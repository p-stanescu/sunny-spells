import type { NearestParkPoint } from '../../../../features/home/national-parks-carousel/find-nearest-park-points/types/findNearestParkPointsTypes.ts';

export type NationalParksCarouselProps = {
  className: string;
  parkPoints: ReadonlyArray<NearestParkPoint>;
};
