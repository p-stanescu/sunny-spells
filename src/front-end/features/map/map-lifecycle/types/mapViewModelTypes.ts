import type { RefObject } from 'react';

export type MapContainerReference = RefObject<HTMLDivElement | null>;

export type MapViewModel<MapInstance> = {
  initializedMap: MapInstance | null;
  mapContainerRef: MapContainerReference;
};

export type SetInitializedMap<MapInstance> = (map: MapInstance) => void;

export type MountMap<MapInstance> = (
  mapContainer: HTMLDivElement,
  setInitializedMap: SetInitializedMap<MapInstance>,
) => MapInstance;

export type UnmountMap<MapInstance> = (map: MapInstance) => void;
