import type { CalculateNextZoomArgs } from './types/navigationTypes.ts';

/** Calculates one zoom step within the map's supported range. */
export function calculateNextZoom({
  direction,
  currentZoom,
  minimumZoom,
  maximumZoom,
}: CalculateNextZoomArgs): number {
  const zoomStep = direction === 'in' ? 1 : -1;

  const requestedZoom = currentZoom + zoomStep;

  const nextZoom = Math.max(minimumZoom, Math.min(maximumZoom, requestedZoom));

  return nextZoom;
}
