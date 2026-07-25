import type maplibregl from 'maplibre-gl';
import { describe, expect, it, vi } from 'vitest';

import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { updateWeatherPointSource } from '../../utilities/updateWeatherPointSource.ts';

const weatherData: GeoLocationWeatherData = {
  generatedAt: '2026-07-25T12:00:00.000Z',
  nationalParks: {
    northYorkMoors: {
      id: 'north-york-moors',
      name: 'North York Moors',
      designation: 'national-park',
      points: [
        {
          id: 'fylingdales',
          name: 'Fylingdales',
          coordinate: {
            lat: 54.35857,
            lon: -0.66999,
          },
          type: 'metoffice-auto-weather-station',
          zone: 'north-east',
          populationRank: 0,
          weather: {
            temperature: {
              value: 14.6,
              unit: 'celsius',
            },
          },
        },
      ],
    },
  },
};

describe('updateWeatherPointSource', () => {
  it('sets the transformed weather-point data on the GeoJSON source', () => {
    const setData = vi.fn();

    const map = {
      getSource: vi.fn().mockReturnValue({
        setData,
      }),
    } as unknown as maplibregl.Map;

    updateWeatherPointSource({ map, weatherData });

    expect(setData).toHaveBeenCalledWith({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: {
            id: 'fylingdales',
            name: 'Fylingdales',
            parkName: 'North York Moors',
            populationRank: 0,
            temperature: 15,
            temperatureLabel: '15°C',
          },
          geometry: {
            type: 'Point',
            coordinates: [-0.66999, 54.35857],
          },
        },
      ],
    });
  });

  it('does nothing when the weather-point source is unavailable', () => {
    const map = {
      getSource: vi.fn().mockReturnValue(undefined),
    } as unknown as maplibregl.Map;

    expect(() => updateWeatherPointSource({ map, weatherData })).not.toThrow();
  });
});
