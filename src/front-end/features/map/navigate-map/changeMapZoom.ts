import type { Result } from '../../../../result-utils/result.ts';
import type { ChangeMapZoomArgs } from './types/navigationTypes.ts';

/** Moves one zoom level while respecting the map's supported range. */
export function changeMapZoom({
  direction,
  currentZoom,
  minimumZoom,
  maximumZoom,
  changeZoom,
}: ChangeMapZoomArgs): Result<null, unknown> {
  const zoomStep = direction === 'in' ? 1 : -1;

  const requestedZoom = currentZoom + zoomStep;

  const zoom = Math.max(minimumZoom, Math.min(maximumZoom, requestedZoom));

  return changeZoom(zoom);
}
