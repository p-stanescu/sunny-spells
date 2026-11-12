import type { Map } from 'maplibre-gl';

export type TemperaturePointMap = Pick<
  Map,
  'getSource' | 'getLayer' | 'addSource' | 'addLayer'
>;

export type TemperatureMarkerMap = Pick<
  Map,
  'setMissingStyleImageResolver' | 'loadImage' | 'hasImage' | 'addImage'
>;

export type TemperaturePointLayerTier = {
  labelLayerId: string;
  maxPopulationRank: number;
  minZoom: number;
  maxZoom: number;
};
