import type { RefObject } from 'react';
import type { Map } from 'maplibre-gl';

type MapContainerReference = RefObject<HTMLDivElement | null>;

export type MapLoadState =
  | { status: 'loading'; initializedMap: null }
  | { status: 'ready'; initializedMap: Map };

export type MapViewModel = {
  status: MapLoadState['status'];
  mapContainerRef: MapContainerReference;
};
