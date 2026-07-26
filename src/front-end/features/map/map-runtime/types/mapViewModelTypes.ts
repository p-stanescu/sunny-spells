import type { RefObject } from 'react';

export type MapContainerReference = RefObject<HTMLDivElement | null>;

export type MapInstanceReference<MapInstance> = RefObject<MapInstance | null>;

export type MapViewModelParameters = {
  mapContainerRef: MapContainerReference;
};

export type MapViewModelDependencies<MapInstance> = {
  createMap(mapContainer: HTMLDivElement): MapInstance;
  onMapLoad(map: MapInstance, listener: () => void): void;
  addNavigationControl(map: MapInstance): void;
  removeMap(map: MapInstance): void;
  applyMapLabelStyles(map: MapInstance): void;
};
