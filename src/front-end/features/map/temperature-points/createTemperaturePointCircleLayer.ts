import { TEMPERATURE_POINTS_SOURCE_ID } from './temperaturePointLayerConfiguration.ts';
import type {
  TemperaturePointCircleLayer,
  TemperaturePointLayerTier,
} from './temperaturePointTypes.ts';

/**
 * Creates the blue, white-stroked point layer for one map zoom tier.
 *
 * @param layerTier - The IDs, rank threshold, and zoom range for the tier.
 * @returns A circle-layer specification ready to add to the map.
 */
export function createTemperaturePointCircleLayer(
  layerTier: TemperaturePointLayerTier,
): TemperaturePointCircleLayer {
  const { circleLayerId, maxPopulationRank, maxZoom, minZoom } = layerTier;

  const populationRankFilter: TemperaturePointCircleLayer['filter'] = [
    '<=',
    ['get', 'populationRank'],
    maxPopulationRank,
  ];

  const circleLayer: TemperaturePointCircleLayer = {
    id: circleLayerId,
    type: 'circle',
    source: TEMPERATURE_POINTS_SOURCE_ID,
    minzoom: minZoom,
    maxzoom: maxZoom,
    filter: populationRankFilter,
    paint: {
      'circle-color': '#35a6c8',
      'circle-radius': ['interpolate', ['linear'], ['zoom'], 5, 7, 10, 11],
      'circle-stroke-color': '#ffffff',
      'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 5, 3, 10, 4],
    },
  };

  return circleLayer;
}
