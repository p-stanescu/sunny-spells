import type { SymbolLayerSpecification } from 'maplibre-gl';
import {
  TEMPERATURE_MARKER_IMAGE_ID,
  TEMPERATURE_POINTS_SOURCE_ID,
} from './temperaturePointLayerConfiguration.ts';
import type { TemperaturePointLayerTier } from './types/temperatureRenderingTypes.ts';

/** Places the temperature inside a pin for one zoom and population-rank range. */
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
      'icon-anchor': 'bottom',
      'icon-padding': 4,
      'text-padding': 4,
      'symbol-sort-key': ['get', 'populationRank'],
      'text-field': ['get', 'temperatureLabel'],
      'text-anchor': 'center',
      'text-font': ['Noto Sans Bold'],
      // The white circle sits 48 pixels above the pin tip at a 16-pixel text size.
      'text-offset': [0, -3],
      'icon-size': ['interpolate', ['linear'], ['zoom'], 5, 0.5292, 10, 0.7056],
      'text-size': [
        'interpolate',
        ['linear'],
        ['zoom'],
        5,
        8.4672,
        10,
        11.2896,
      ],
    },
    paint: {
      'text-color': '#000000',
    },
  };

  return labelLayer;
}
