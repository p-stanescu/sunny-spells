import type { Result } from '../../../../result-utils/result.ts';
import type { ResetMapViewArgs } from './types/navigationTypes.ts';

export function resetMapView({
  restoreOverview,
}: ResetMapViewArgs): Result<null, unknown> {
  return restoreOverview();
}
