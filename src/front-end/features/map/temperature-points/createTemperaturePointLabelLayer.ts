import { TEMPERATURE_POINTS_SOURCE_ID } from './temperaturePointLayerConfiguration.ts';
import type {
  TemperaturePointLabelLayer,
  TemperaturePointLayerTier,
} from './temperaturePointTypes.ts';

/**
 * Creates the readable, collision-aware temperature label for one zoom tier.
 *
 * @param layerTier - The IDs, rank threshold, and zoom range for the tier.
 * @returns A symbol-layer specification ready to add to the map.
 */
export function createTemperaturePointLabelLayer(
  layerTier: TemperaturePointLayerTier,
): TemperaturePointLabelLayer {
  const { labelLayerId, maxPopulationRank, maxZoom, minZoom } = layerTier;

  const populationRankFilter: TemperaturePointLabelLayer['filter'] = [
    '<=',
    ['get', 'populationRank'],
    maxPopulationRank,
  ];

  const labelLayer: TemperaturePointLabelLayer = {
    id: labelLayerId,
    type: 'symbol',
    source: TEMPERATURE_POINTS_SOURCE_ID,
    minzoom: minZoom,
    maxzoom: maxZoom,
    filter: populationRankFilter,
    layout: {
      'symbol-sort-key': ['get', 'populationRank'],
      'text-allow-overlap': false,
      'text-field': ['get', 'temperatureLabel'],
      'text-ignore-placement': false,
      'text-offset': [0.9, 0],
      'text-size': ['interpolate', ['linear'], ['zoom'], 5, 24, 10, 30],
    },
    paint: {
      'text-color': '#1f352d',
      'text-halo-blur': 2,
      'text-halo-color': '#ffffff',
      'text-halo-width': 8,
    },
  };

  return labelLayer;
}
