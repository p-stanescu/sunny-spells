import type { Result } from '../../../../../result-utils/result.ts';

export type ZoomDirection = 'in' | 'out';

export type ChangeMapZoomArgs = Readonly<{
  direction: ZoomDirection;
  currentZoom: number;
  minimumZoom: number;
  maximumZoom: number;
  changeZoom: (zoom: number) => Result<null, unknown>;
}>;

export type ResetMapViewArgs = Readonly<{
  restoreOverview: () => Result<null, unknown>;
}>;
