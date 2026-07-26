import type { RefObject } from 'react';

export type MapContainerReference = RefObject<HTMLDivElement | null>;

export type MapViewModel = {
  mapContainerRef: MapContainerReference;
};

export type MountMap<MapInstance> = (
  mapContainer: HTMLDivElement,
) => MapInstance;

export type UnmountMap<MapInstance> = (map: MapInstance) => void;
