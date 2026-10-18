export type MapView = {
  bounds: [[number, number], [number, number]];
  padding: number;
};

export type AnimatedMapView = {
  padding: number;
  speed: number;
};

export type ResettableMap = {
  fitBounds: (bounds: MapView['bounds'], options: AnimatedMapView) => unknown;
};

export type ResetMapViewControl = {
  onAdd: (map: ResettableMap) => HTMLElement;
  onRemove: () => void;
};
