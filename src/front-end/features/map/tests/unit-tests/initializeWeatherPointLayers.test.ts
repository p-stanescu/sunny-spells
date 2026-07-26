import { describe, expect, it, vi } from 'vitest';

import type { WeatherPointLayerTier } from '../../data-layer-presentation/weather-points/types/weatherPointPresentationTypes.ts';
import { initializeWeatherPointLayers } from '../../data-layer-presentation/weather-points/utilities/initializeWeatherPointLayers.ts';

const EXPECTED_TIERS: ReadonlyArray<WeatherPointLayerTier> = [
  {
    circleLayerId: 'weather-points-broad-circle',
    labelLayerId: 'weather-points-broad-label',
    maxPopulationRank: 0,
    minZoom: 0,
    maxZoom: 6,
  },
  {
    circleLayerId: 'weather-points-regional-circle',
    labelLayerId: 'weather-points-regional-label',
    maxPopulationRank: 1,
    minZoom: 6,
    maxZoom: 7,
  },
  {
    circleLayerId: 'weather-points-park-circle',
    labelLayerId: 'weather-points-park-label',
    maxPopulationRank: 3,
    minZoom: 7,
    maxZoom: 8.5,
  },
  {
    circleLayerId: 'weather-points-local-circle',
    labelLayerId: 'weather-points-local-label',
    maxPopulationRank: 99,
    minZoom: 8.5,
    maxZoom: 24,
  },
];

describe('initializeWeatherPointLayers', () => {
  it('adds the empty source and every circle and label tier', () => {
    const addSource = vi.fn();

    const addLayer = vi.fn();

    const map = {
      getSource: vi.fn().mockReturnValue(undefined),
      addSource,
      addLayer,
    } satisfies Parameters<typeof initializeWeatherPointLayers>[0];

    initializeWeatherPointLayers(map);

    expect(addSource).toHaveBeenCalledWith('weather-points', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: [],
      },
    });
    expect(addLayer).toHaveBeenCalledTimes(8);

    EXPECTED_TIERS.forEach((tier, tierIndex) => {
      const filter = ['<=', ['get', 'populationRank'], tier.maxPopulationRank];

      expect(addLayer).toHaveBeenNthCalledWith(
        tierIndex * 2 + 1,
        expect.objectContaining({
          id: tier.circleLayerId,
          type: 'circle',
          source: 'weather-points',
          minzoom: tier.minZoom,
          maxzoom: tier.maxZoom,
          filter,
          paint: {
            'circle-color': '#35a6c8',
            'circle-radius': [
              'interpolate',
              ['linear'],
              ['zoom'],
              5,
              7,
              10,
              11,
            ],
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
        }),
      );
      expect(addLayer).toHaveBeenNthCalledWith(
        tierIndex * 2 + 2,
        expect.objectContaining({
          id: tier.labelLayerId,
          type: 'symbol',
          source: 'weather-points',
          minzoom: tier.minZoom,
          maxzoom: tier.maxZoom,
          filter,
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
        }),
      );
    });
  });

  it('does not add duplicate layers when the source already exists', () => {
    const addSource = vi.fn();

    const addLayer = vi.fn();

    const map = {
      getSource: vi.fn().mockReturnValue({}),
      addSource,
      addLayer,
    } satisfies Parameters<typeof initializeWeatherPointLayers>[0];

    initializeWeatherPointLayers(map);

    expect(addSource).not.toHaveBeenCalled();
    expect(addLayer).not.toHaveBeenCalled();
  });
});
