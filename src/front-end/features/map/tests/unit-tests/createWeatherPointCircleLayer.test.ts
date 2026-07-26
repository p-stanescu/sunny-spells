import { describe, expect, it } from 'vitest';

import type { WeatherPointLayerTier } from '../../data-layer-presentation/weather-points/types/weatherPointPresentationTypes.ts';
import { createWeatherPointCircleLayer } from '../../data-layer-presentation/weather-points/utilities/createWeatherPointCircleLayer.ts';

describe('createWeatherPointCircleLayer', () => {
  it('creates a circle layer specification for the supplied tier', () => {
    const layerTier = {
      circleLayerId: 'weather-points-regional-circle',
      labelLayerId: 'weather-points-regional-label',
      maxPopulationRank: 1,
      minZoom: 6,
      maxZoom: 7,
    } satisfies WeatherPointLayerTier;

    const circleLayer = createWeatherPointCircleLayer(layerTier);

    expect(circleLayer).toEqual({
      id: 'weather-points-regional-circle',
      type: 'circle',
      source: 'weather-points',
      minzoom: 6,
      maxzoom: 7,
      filter: ['<=', ['get', 'populationRank'], 1],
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
});
