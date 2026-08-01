import { describe, expect, it } from 'vitest';

import { createTemperaturePointCircleLayer } from '../../temperature-points/createTemperaturePointCircleLayer.ts';
import { createTemperaturePointLabelLayer } from '../../temperature-points/createTemperaturePointLabelLayer.ts';
import type { TemperaturePointLayerTier } from '../../temperature-points/temperaturePointTypes.ts';

const layerTier: TemperaturePointLayerTier = {
  circleLayerId: 'weather-points-park-circle',
  labelLayerId: 'weather-points-park-label',
  maxPopulationRank: 3,
  minZoom: 7,
  maxZoom: 8.5,
};

describe('temperature-point layer creation', () => {
  it('creates the circle presentation for a zoom tier', () => {
    expect(createTemperaturePointCircleLayer(layerTier)).toEqual({
      id: 'weather-points-park-circle',
      type: 'circle',
      source: 'weather-points',
      minzoom: 7,
      maxzoom: 8.5,
      filter: ['<=', ['get', 'populationRank'], 3],
      paint: {
        'circle-color': '#35a6c8',
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 5, 7, 10, 11],
        'circle-stroke-color': '#ffffff',
        'circle-stroke-width': [
          'interpolate',
          ['linear'],
          ['zoom'],
          5,
          3,
          10,
          4,
        ],
      },
    });
  });

  it('creates the readable temperature-label presentation for a zoom tier', () => {
    expect(createTemperaturePointLabelLayer(layerTier)).toEqual({
      id: 'weather-points-park-label',
      type: 'symbol',
      source: 'weather-points',
      minzoom: 7,
      maxzoom: 8.5,
      filter: ['<=', ['get', 'populationRank'], 3],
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
    });
  });
});
