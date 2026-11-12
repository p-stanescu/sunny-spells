import type { TemperaturePointLayerTier } from './types/temperatureRenderingTypes.ts';

/**
 * Stable identifier shared by the temperature GeoJSON source and its layers.
 */
export const TEMPERATURE_POINTS_SOURCE_ID = 'weather-points';

export const TEMPERATURE_MARKER_IMAGE_ID = 'weather-temperature-marker';

/**
 * Population-rank and zoom ranges progressively reveal more temperature
 * points as a user moves from a UK overview to local map detail.
 */
export const TEMPERATURE_POINT_LAYER_TIERS: TemperaturePointLayerTier[] = [
  {
    labelLayerId: 'weather-points-broad-label',
    maxPopulationRank: 0,
    minZoom: 0,
    maxZoom: 6,
  },
  {
    labelLayerId: 'weather-points-regional-label',
    maxPopulationRank: 1,
    minZoom: 6,
    maxZoom: 7,
  },
  {
    labelLayerId: 'weather-points-park-label',
    maxPopulationRank: 3,
    minZoom: 7,
    maxZoom: 8.5,
  },
  {
    labelLayerId: 'weather-points-local-label',
    maxPopulationRank: 99,
    minZoom: 8.5,
    maxZoom: 24,
  },
];
