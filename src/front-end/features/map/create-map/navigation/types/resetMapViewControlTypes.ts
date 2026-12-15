import type { FitBoundsOptions, LngLatBoundsLike, Map } from 'maplibre-gl';

export type MapView = {
  bounds: LngLatBoundsLike;
  padding: NonNullable<FitBoundsOptions['padding']>;
};

type ResettableMap = Pick<Map, 'fitBounds'>;

export type ResetMapViewControl = {
  onAdd: (map: ResettableMap) => HTMLElement;
  onRemove: () => void;
};
