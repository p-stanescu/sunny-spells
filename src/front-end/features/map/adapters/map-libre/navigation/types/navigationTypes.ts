export type ZoomDirection = 'in' | 'out';

export type CalculateNextZoomArgs = Readonly<{
  direction: ZoomDirection;
  currentZoom: number;
  minimumZoom: number;
  maximumZoom: number;
}>;
