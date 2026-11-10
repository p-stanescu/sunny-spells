import type { MapView } from './types/resetMapViewControlTypes.ts';

export const DEFAULT_MAP_VIEW: MapView = {
  bounds: [
    [-11, 49.8],
    [2, 61],
  ],
  padding: 32,
};

export const MAP_CONTROL_ANIMATION_SPEED = 1.2;
