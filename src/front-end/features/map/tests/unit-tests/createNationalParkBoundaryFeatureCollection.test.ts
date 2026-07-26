import { describe, expect, it } from 'vitest';

import type { GeographicBoundary } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { createNationalParkBoundaryFeatureCollection } from '../../data-layer-presentation/national-park-boundary/utilities/createNationalParkBoundaryFeatureCollection.ts';

const northYorkMoorsBoundary: GeographicBoundary = {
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

describe('createNationalParkBoundaryFeatureCollection', () => {
  it('creates a GeoJSON feature for the North York Moors boundary only', () => {
    const weatherData = createWeatherData({
      northYorkMoors: createPark({
        id: 'north-york-moors',
        name: 'North York Moors',
        boundary: northYorkMoorsBoundary,
      }),
      lakeDistrict: createPark({
        id: 'lake-district',
        name: 'Lake District',
        boundary: {
          type: 'Polygon',
          coordinates: [],
        },
      }),
    });

    expect(createNationalParkBoundaryFeatureCollection(weatherData)).toEqual({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: {
            id: 'north-york-moors',
            name: 'North York Moors',
          },
          geometry: northYorkMoorsBoundary,
        },
      ],
    });
  });

  it('returns no features when the North York Moors has no boundary', () => {
    const weatherData = createWeatherData({
      northYorkMoors: createPark({
        id: 'north-york-moors',
        name: 'North York Moors',
      }),
    });

    expect(createNationalParkBoundaryFeatureCollection(weatherData)).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });

  it('returns no features when the North York Moors is absent', () => {
    const weatherData = createWeatherData({
      lakeDistrict: createPark({
        id: 'lake-district',
        name: 'Lake District',
      }),
    });

    expect(createNationalParkBoundaryFeatureCollection(weatherData)).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });
});

function createWeatherData(
  nationalParks: GeoLocationWeatherData['nationalParks'],
): GeoLocationWeatherData {
  return {
    generatedAt: '2026-07-25T12:00:00.000Z',
    nationalParks,
  };
}

function createPark(
  overrides: Partial<GeoLocationWeatherData['nationalParks'][string]>,
): GeoLocationWeatherData['nationalParks'][string] {
  return {
    id: 'north-york-moors',
    name: 'North York Moors',
    designation: 'national-park',
    points: [],
    ...overrides,
  };
}
