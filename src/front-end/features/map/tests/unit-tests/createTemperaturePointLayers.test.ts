import { describe, expect, it } from 'vitest';

import { createTemperaturePointLabelLayer } from '../../temperature-points/createTemperaturePointLayers.ts';
import type { TemperaturePointLayerTier } from '../../temperature-points/temperaturePointTypes.ts';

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
    });
  });
});
