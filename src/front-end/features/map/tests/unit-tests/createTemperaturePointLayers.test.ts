import { describe, expect, it } from 'vitest';

import { createTemperaturePointLabelLayer } from '../../adapters/map-libre/temperatures/createTemperaturePointLayers.ts';
import type { TemperaturePointLayerTier } from '../../adapters/map-libre/temperatures/types/temperatureRenderingTypes.ts';

const layerTier: TemperaturePointLayerTier = {
  labelLayerId: 'weather-points-park-label',
  maxPopulationRank: 3,
  minZoom: 7,
  maxZoom: 8.5,
};

describe('temperature-point layer creation', () => {
  it('centres the temperature inside its pin for a zoom tier', () => {
    expect(createTemperaturePointLabelLayer(layerTier)).toEqual({
      id: 'weather-points-park-label',
      type: 'symbol',
      source: 'weather-points',
      minzoom: 7,
      maxzoom: 8.5,
      filter: ['<=', ['get', 'populationRank'], 3],
      layout: {
        'icon-image': 'weather-temperature-marker',
        'icon-anchor': 'bottom',
        'icon-padding': 4,
        'text-padding': 4,
        'symbol-sort-key': ['get', 'populationRank'],
        'text-field': ['get', 'temperatureLabel'],
        'text-anchor': 'center',
        'text-font': ['Noto Sans Bold'],
        'text-offset': [0, -3],
        'icon-size': [
          'interpolate',
          ['linear'],
          ['zoom'],
          5,
          0.5292,
          10,
          0.7056,
        ],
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
    });
  });
});
