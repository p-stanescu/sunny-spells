import type { RefObject } from 'react';

export type MapContainerReference = RefObject<HTMLDivElement | null>;

export type MapViewModel<MapInstance> = {
  loadedMap: MapInstance | null;
  mapContainerRef: MapContainerReference;
};

export type NotifyMapLoaded<MapInstance> = (map: MapInstance) => void;

export type MountMap<MapInstance> = (
  mapContainer: HTMLDivElement,
  notifyMapLoaded: NotifyMapLoaded<MapInstance>,
) => MapInstance;

export type UnmountMap<MapInstance> = (map: MapInstance) => void;
