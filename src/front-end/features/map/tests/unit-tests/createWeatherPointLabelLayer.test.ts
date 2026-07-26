import { describe, expect, it } from 'vitest';

import type { WeatherPointLayerTier } from '../../data-layer-presentation/weather-points/types/weatherPointPresentationTypes.ts';
import { createWeatherPointLabelLayer } from '../../data-layer-presentation/weather-points/utilities/createWeatherPointLabelLayer.ts';

describe('createWeatherPointLabelLayer', () => {
  it('creates a temperature label layer specification for the supplied tier', () => {
    const layerTier = {
      circleLayerId: 'weather-points-park-circle',
      labelLayerId: 'weather-points-park-label',
      maxPopulationRank: 3,
      minZoom: 7,
      maxZoom: 8.5,
    } satisfies WeatherPointLayerTier;

    const labelLayer = createWeatherPointLabelLayer(layerTier);

    expect(labelLayer).toEqual({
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
