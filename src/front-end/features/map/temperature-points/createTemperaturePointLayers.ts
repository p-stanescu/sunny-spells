import { TEMPERATURE_POINTS_SOURCE_ID } from './temperaturePointLayerConfiguration.ts';
import type {
  TemperaturePointLabelLayer,
  TemperaturePointLayerTier,
} from './temperaturePointTypes.ts';
import { createPopulationRankFilter } from './utilities/createPopulationRankFilter.ts';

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

  const populationRankFilter = createPopulationRankFilter(maxPopulationRank);

  const labelLayer: TemperaturePointLabelLayer = {
    id: labelLayerId,
    type: 'symbol',
    source: TEMPERATURE_POINTS_SOURCE_ID,
    minzoom: minZoom,
    maxzoom: maxZoom,
    filter: populationRankFilter,
    layout: {
      'icon-image': 'weather-temperature-dot',
      'icon-optional': false,
      'text-optional': false,
      'icon-allow-overlap': false,
      'icon-ignore-placement': false,
      'icon-padding': 4,
      'text-padding': 4,
      'symbol-sort-key': ['get', 'populationRank'],
      'text-allow-overlap': false,
      'text-field': ['get', 'temperatureLabel'],
      'text-ignore-placement': false,
      'text-anchor': 'left',
      'text-offset': [0.9, 0],
      'text-size': ['interpolate', ['linear'], ['zoom'], 5, 14, 10, 18],
    },
    paint: {
      'text-color': '#1F352D',
      'text-halo-blur': 2,
      'text-halo-color': '#FFFFFF',
      'text-halo-width': 2,
    },
  };

  return labelLayer;
}
