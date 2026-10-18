import type { RefObject } from 'react';
import type { mountMap } from '../../adapters/map-libre/lifecycle/mapLibreMapLifecycleAdapter.ts';

export type MountedMap = ReturnType<typeof mountMap>;

export type MapContainerReference = RefObject<HTMLDivElement | null>;

export type MapViewModel<MapInstance> = {
  initializedMap: MapInstance | null;
  mapContainerRef: MapContainerReference;
};
