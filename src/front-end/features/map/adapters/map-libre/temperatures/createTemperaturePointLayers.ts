import type { SymbolLayerSpecification } from 'maplibre-gl';
import { TOWN_LABEL_MIN_ZOOM } from '../labels/mapLabelStyleConfiguration.ts';
import {
  TEMPERATURE_MARKER_IMAGE_ID,
  TEMPERATURE_POINTS_SOURCE_ID,
} from './temperaturePointLayerConfiguration.ts';
import type { TemperaturePointLayerTier } from './types/temperatureRenderingTypes.ts';

/** Creates a marker and label layer for one zoom and population-rank range. */
export function createTemperaturePointLabelLayer(
  layerTier: TemperaturePointLayerTier,
): SymbolLayerSpecification {
  const { labelLayerId, maxPopulationRank, maxZoom, minZoom } = layerTier;

  const labelLayer: SymbolLayerSpecification = {
    id: labelLayerId,
    type: 'symbol',
    source: TEMPERATURE_POINTS_SOURCE_ID,
    minzoom: minZoom,
    maxzoom: maxZoom,
    filter: ['<=', ['get', 'populationRank'], maxPopulationRank],
    layout: {
      'icon-image': TEMPERATURE_MARKER_IMAGE_ID,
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
