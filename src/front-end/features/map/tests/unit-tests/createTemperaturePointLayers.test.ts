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
  it('creates the readable temperature-label presentation for a zoom tier', () => {
    expect(createTemperaturePointLabelLayer(layerTier)).toEqual({
      id: 'weather-points-park-label',
      type: 'symbol',
      source: 'weather-points',
      minzoom: 7,
      maxzoom: 8.5,
      filter: ['<=', ['get', 'populationRank'], 3],
      layout: {
        'icon-image': 'weather-temperature-pill',
        'icon-optional': false,
        'text-optional': false,
        'icon-allow-overlap': false,
        'icon-ignore-placement': false,
        'icon-padding': 4,
        'text-padding': 4,
        'symbol-sort-key': ['get', 'populationRank'],
        'text-allow-overlap': false,
        'text-field': [
          'step',
          ['zoom'],
          ['get', 'temperatureLabel'],
          8,
          ['concat', ['get', 'name'], '  ', ['get', 'temperatureLabel']],
        ],
        'text-ignore-placement': false,
        'text-anchor': 'center',
        'text-font': ['Noto Sans Regular'],
        'text-offset': [0, 0],
        'text-max-width': 100,
        'icon-text-fit': 'width',
        'icon-size': ['interpolate', ['linear'], ['zoom'], 5, 0.8, 10, 1],
        'text-size': ['interpolate', ['linear'], ['zoom'], 5, 10, 10, 12],
      },
      paint: {
        'text-color': '#203454',
        'text-halo-blur': 0,
        'text-halo-color': '#FFFFFF',
        'text-halo-width': 0,
      },
    });
  });
});
