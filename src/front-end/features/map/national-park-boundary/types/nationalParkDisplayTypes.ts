import type { Result } from '../../../../../result-utils/result.ts';
import type { NationalParkBoundaryFeatureCollection } from '../display-national-parks/types/nationalParkTypes.ts';

export type NationalParkDisplayResult = Result<
  NationalParkBoundaryFeatureCollection | null,
  unknown
>;
