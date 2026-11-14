import type { RefObject } from 'react';
import type { MapLifecycle } from './mapLifecycleTypes.ts';

export type MapContainerReference = RefObject<HTMLDivElement | null>;

export type MapLoadState =
  | { status: 'loading'; initializedMap: null }
  | { status: 'ready'; initializedMap: MapLifecycle };

export type MapViewModel = MapLoadState & {
  mapContainerRef: MapContainerReference;
};
