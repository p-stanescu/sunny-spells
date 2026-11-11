import type { Map } from 'maplibre-gl';

export type TemperaturePointMap = Pick<
  Map,
  'getSource' | 'getLayer' | 'loadImage' | 'addImage' | 'addSource' | 'addLayer'
>;

export type TemperatureMarkerImage = HTMLImageElement | ImageBitmap;

export type TemperaturePointLayerTier = {
  labelLayerId: string;
  maxPopulationRank: number;
  minZoom: number;
  maxZoom: number;
};
