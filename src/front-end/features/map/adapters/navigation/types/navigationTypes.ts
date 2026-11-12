export type ZoomDirection = 'in' | 'out';

export type CalculateZoomLevelArgs = Readonly<{
  direction: ZoomDirection;
  currentZoom: number;
}>;
