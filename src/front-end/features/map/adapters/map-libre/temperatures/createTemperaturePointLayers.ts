import { TOWN_LABEL_MIN_ZOOM } from '../labels/mapLabelStyleConfiguration.ts';
import { TEMPERATURE_POINTS_SOURCE_ID } from './temperaturePointLayerConfiguration.ts';
import type {
  TemperaturePointLabelLayer,
  TemperaturePointLayerTier,
} from './types/temperatureRenderingTypes.ts';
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
      'icon-image': 'weather-temperature-marker',
      'icon-padding': 4,
      'text-padding': 4,
      'symbol-sort-key': ['get', 'populationRank'],
      'text-field': [
        'step',
        ['zoom'],
        ['get', 'temperatureLabel'],
        TOWN_LABEL_MIN_ZOOM,
        ['concat', ['get', 'name'], '  ', ['get', 'temperatureLabel']],
      ],
      'text-anchor': 'left',
      'text-font': ['Noto Sans Regular'],
      'text-offset': [1.25, 0],
      'text-max-width': 100,
      'icon-size': ['interpolate', ['linear'], ['zoom'], 5, 0.8, 10, 1],
      'text-size': ['interpolate', ['linear'], ['zoom'], 5, 10, 10, 12],
    },
    paint: {
      'text-color': '#203454',
      'text-halo-color': '#FFFFFF',
      'text-halo-width': 2,
    },
  };

  return labelLayer;
}
