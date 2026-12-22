import type { FitBoundsOptions, LngLatBoundsLike } from 'maplibre-gl';

export type MapView = {
  bounds: LngLatBoundsLike;
  padding: NonNullable<FitBoundsOptions['padding']>;
};
