import { describe, expect, it } from 'vitest';

import type {
  GeoLocationWeatherData,
  WeatherDataNationalPark,
  WeatherDataPoint,
} from '../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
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
): Readonly<{
  generatedAt: string;
  nationalParks: Partial<GeoLocationWeatherData['nationalParks']>;
}> {
  return {
    generatedAt: '2026-08-05T12:00:00.000Z',
    nationalParks,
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
  it('returns the closest location from each of the three nearest distinct parks', () => {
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
        parkId: 'new-forest',
        pointId: 'new-forest-nearest',
      },
      {
        parkId: 'broads',
        pointId: 'broads-nearest',
      },
    ]);
  });

  it('uses three results by default', () => {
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
    });

    expect(results).toHaveLength(3);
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
    });

    expect(results).toHaveLength(1);
    expect(results[0]?.park.id).toBe('new-forest');
  });

  it('returns no locations when the limit is not positive', () => {
    const weatherData = createWeatherData({
      southDowns: createNationalPark('south-downs', [
        createWeatherPoint('south-downs', 51.6, -0.127758),
      ]),
    });

    const results = findNearestParkPoints({
      userCoordinate: {
        lat: 51.507351,
        lon: -0.127758,
      },
      weatherData,
      limit: 0,
    });

    expect(results).toStrictEqual([]);
  });
});
