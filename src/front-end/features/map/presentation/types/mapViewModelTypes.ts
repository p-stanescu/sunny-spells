import type { RefObject } from 'react';
import type { MapLifecycle } from './mapLifecycleTypes.ts';

export type MapContainerReference = RefObject<HTMLDivElement | null>;

export type MapViewModel = {
  initializedMap: MapLifecycle | null;
  mapContainerRef: MapContainerReference;
};
