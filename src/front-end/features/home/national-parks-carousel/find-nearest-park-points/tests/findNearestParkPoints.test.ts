import { describe, expect, it } from 'vitest';

import type {
  GeoLocationWeatherData,
  WeatherDataNationalPark,
  WeatherDataPoint,
} from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { weatherData as fixtureWeatherData } from '../../../../../weather-data/weather-data-cache/tests/weatherDataCacheFixture.ts';
import {
  calculateHaversineDistanceMiles,
  findNearestParkPoints,
} from '../findNearestParkPoints.ts';

function createWeatherPoint(
  id: string,
  latitude: number,
  longitude: number,
): WeatherDataPoint {
  return {
    id,
    name: id,
    coordinate: {
      lat: latitude,
      lon: longitude,
    },
    type: 'settlement',
    zone: 'central',
    populationRank: 1,
    weather: {
      temperature: {
        value: 20,
        unit: 'celsius',
      },
    },
  };
}

function createNationalPark(
  id: WeatherDataNationalPark['id'],
  points: ReadonlyArray<WeatherDataPoint>,
): WeatherDataNationalPark {
  return {
    id,
    name: id,
    designation: 'national-park',
    points,
  };
}

function createWeatherData(
  nationalParks: Partial<GeoLocationWeatherData['nationalParks']>,
): GeoLocationWeatherData {
  const emptyNationalParks = { ...fixtureWeatherData.nationalParks };

  const nationalParkKeys = Object.keys(emptyNationalParks) as Array<
    keyof GeoLocationWeatherData['nationalParks']
  >;

  for (const nationalParkKey of nationalParkKeys) {
    const nationalPark = emptyNationalParks[nationalParkKey];

    emptyNationalParks[nationalParkKey] = { ...nationalPark, points: [] };
  }

  return {
    generatedAt: '2026-08-05T12:00:00.000Z',
    nationalParks: { ...emptyNationalParks, ...nationalParks },
  };
}

describe('calculateHaversineDistanceMiles', () => {
  it('returns zero for matching coordinates', () => {
    const coordinate = {
      lat: 51.507351,
      lon: -0.127758,
    };

    expect(calculateHaversineDistanceMiles(coordinate, coordinate)).toBe(0);
  });

  it('calculates the distance between London and Paris', () => {
    const london = {
      lat: 51.507351,
      lon: -0.127758,
    };

    const paris = {
      lat: 48.8566,
      lon: 2.3522,
    };

    expect(calculateHaversineDistanceMiles(london, paris)).toBeCloseTo(
      213.48,
      1,
    );
  });
});

describe('findNearestParkPoints', () => {
  it('returns the three closest points even when they belong to the same park', () => {
    const weatherData = createWeatherData({
      southDowns: createNationalPark('south-downs', [
        createWeatherPoint('south-downs-second', 51.7, -0.127758),
        createWeatherPoint('south-downs-nearest', 51.6, -0.127758),
        createWeatherPoint('south-downs-third', 51.8, -0.127758),
      ]),
      newForest: createNationalPark('new-forest', [
        createWeatherPoint('new-forest-nearest', 51.9, -0.127758),
        createWeatherPoint('new-forest-farther', 52.4, -0.127758),
      ]),
      broads: createNationalPark('broads', [
        createWeatherPoint('broads-nearest', 52, -0.127758),
      ]),
      dartmoor: createNationalPark('dartmoor', [
        createWeatherPoint('dartmoor-nearest', 53, -0.127758),
      ]),
    });

    const results = findNearestParkPoints({
      userCoordinate: {
        lat: 51.507351,
        lon: -0.127758,
      },
      weatherData,
      limit: 3,
    });

    expect(
      results.map(({ park, point }) => ({
        parkId: park.id,
        pointId: point.id,
      })),
    ).toStrictEqual([
      {
        parkId: 'south-downs',
        pointId: 'south-downs-nearest',
      },
      {
        parkId: 'south-downs',
        pointId: 'south-downs-second',
      },
      {
        parkId: 'south-downs',
        pointId: 'south-downs-third',
      },
    ]);

    expect(results[0]?.park).toBe(weatherData.nationalParks.southDowns);
    expect(results[0]?.point).toBe(
      weatherData.nationalParks.southDowns?.points[1],
    );
  });

  it('returns the requested number of points', () => {
    const weatherData = createWeatherData({
      southDowns: createNationalPark('south-downs', [
        createWeatherPoint('south-downs', 51.6, -0.127758),
      ]),
      newForest: createNationalPark('new-forest', [
        createWeatherPoint('new-forest', 51.7, -0.127758),
      ]),
      broads: createNationalPark('broads', [
        createWeatherPoint('broads', 51.8, -0.127758),
      ]),
      dartmoor: createNationalPark('dartmoor', [
        createWeatherPoint('dartmoor', 51.9, -0.127758),
      ]),
    });

    const results = findNearestParkPoints({
      userCoordinate: {
        lat: 51.507351,
        lon: -0.127758,
      },
      weatherData,
      limit: 2,
    });

    expect(results.map(({ point }) => point.id)).toEqual([
      'south-downs',
      'new-forest',
    ]);
  });

  it('keeps points with the same ID in different parks distinct', () => {
    const southDownsPoint = createWeatherPoint('shared-point', 51.6, -0.127758);

    const newForestPoint = createWeatherPoint('shared-point', 51.7, -0.127758);

    const weatherData = createWeatherData({
      southDowns: createNationalPark('south-downs', [southDownsPoint]),
      newForest: createNationalPark('new-forest', [newForestPoint]),
    });

    const results = findNearestParkPoints({
      userCoordinate: { lat: 51.507351, lon: -0.127758 },
      weatherData,
      limit: 2,
    });

    expect(results.map(({ point }) => point)).toEqual([
      southDownsPoint,
      newForestPoint,
    ]);
  });

  it('does not return a result for a park without locations', () => {
    const weatherData = createWeatherData({
      southDowns: createNationalPark('south-downs', []),
      newForest: createNationalPark('new-forest', [
        createWeatherPoint('new-forest', 51.7, -0.127758),
      ]),
    });

    const results = findNearestParkPoints({
      userCoordinate: {
        lat: 51.507351,
        lon: -0.127758,
      },
      weatherData,
      limit: 3,
    });

    expect(results).toHaveLength(1);
    expect(results[0]?.park.id).toBe('new-forest');
  });
});
