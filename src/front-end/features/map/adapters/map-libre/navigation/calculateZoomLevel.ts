import type { CalculateZoomLevelArgs } from './types/navigationTypes.ts';

/** Calculates one zoom step in the requested direction. */
export function calculateZoomLevel({
  direction,
  currentZoom,
}: CalculateZoomLevelArgs): number {
  let zoomLevel: number;

  if (direction === 'in') {
    zoomLevel = currentZoom + 1;
  } else {
    zoomLevel = currentZoom - 1;
  }

  return zoomLevel;
}
