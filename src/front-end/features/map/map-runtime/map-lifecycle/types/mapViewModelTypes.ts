import type { RefObject } from 'react';

export type MapContainerReference = RefObject<HTMLDivElement | null>;

export type MapViewModel = {
  mapContainerRef: MapContainerReference;
};

export type MapViewModelDependencies = {
  mountMap(mapContainer: HTMLDivElement): () => void;
};
