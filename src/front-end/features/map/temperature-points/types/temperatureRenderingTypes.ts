import type { Map } from 'maplibre-gl';

/** The native map methods used by temperature rendering. */
export type TemperaturePointMap = Pick<
  Map,
  'getSource' | 'getLayer' | 'addSource' | 'addLayer'
>;

export type TemperatureMarkerMap = Pick<Map, 'addSprite'>;

export type TemperaturePointLayerTier = {
  layerId: string;
  maxPopulationRank: number;
  minZoom: number;
  maxZoom: number;
};
