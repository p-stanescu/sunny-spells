import { describe, expect, it, vi } from 'vitest';

import type { GeographicBoundary } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { updateNationalParkBoundarySource } from '../../data-layer-presentation/national-park-boundary/utilities/updateNationalParkBoundarySource.ts';

const boundary: GeographicBoundary = {
  type: 'Polygon',
  coordinates: [
    [
      [-1.3, 54.3],
      [-0.4, 54.3],
      [-0.4, 53.9],
      [-1.3, 54.3],
    ],
  ],
};

const weatherData: GeoLocationWeatherData = {
  generatedAt: '2026-07-25T12:00:00.000Z',
  nationalParks: {
    northYorkMoors: {
      id: 'north-york-moors',
      name: 'North York Moors',
      designation: 'national-park',
      boundary,
      points: [],
    },
  },
};

describe('updateNationalParkBoundarySource', () => {
  it('sets the transformed boundary data on the GeoJSON source', () => {
    const setData = vi.fn();

    const source = {
      setData,
    } satisfies Parameters<
      typeof updateNationalParkBoundarySource
    >[0]['source'];

    updateNationalParkBoundarySource({ source, weatherData });

    expect(setData).toHaveBeenCalledWith({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: {
            id: 'north-york-moors',
            name: 'North York Moors',
          },
          geometry: boundary,
        },
      ],
    });
  });

  it('does nothing when the boundary source is unavailable', () => {
    expect(() =>
      updateNationalParkBoundarySource({ source: undefined, weatherData }),
    ).not.toThrow();
  });
});
