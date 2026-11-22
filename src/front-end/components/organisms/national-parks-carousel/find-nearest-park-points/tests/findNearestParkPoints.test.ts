import { describe, expect, it } from 'vitest';

import type { GeographicCoordinate } from '../../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type {
  GeoLocationWeatherData,
  WeatherDataNationalPark,
  WeatherDataPoint,
} from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { weatherData as fixtureWeatherData } from '../../../../../weather-data/weather-data-cache/tests/weatherDataCacheFixture.ts';
import { findNearestParkPoints } from '../findNearestParkPoints.ts';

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

describe('findNearestParkPoints unit test cases', () => {
  const testUserCoordinate: GeographicCoordinate = {
    lat: 51.507351,
    lon: -0.127758,
  };

  describe('success test case', () => {
    it('returns the three closest points even when they belong to the same park', () => {
      const testWeatherData = createWeatherData({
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

      const expectedNearestParkPointIds = [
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
      ];

      const expectedNearestPark = testWeatherData.nationalParks.southDowns;

      const expectedNearestPoint = expectedNearestPark.points[1];

      const nearestParkPoints = findNearestParkPoints({
        userCoordinate: testUserCoordinate,
        weatherData: testWeatherData,
      });

      const actualNearestParkPointIds = nearestParkPoints.map(
        ({ park, point }) => ({
          parkId: park.id,
          pointId: point.id,
        }),
      );

      expect(actualNearestParkPointIds).toStrictEqual(
        expectedNearestParkPointIds,
      );
      expect(nearestParkPoints[0].park).toBe(expectedNearestPark);
      expect(nearestParkPoints[0].point).toBe(expectedNearestPoint);
    });

    it('returns the three closest points across different parks', () => {
      const testWeatherData = createWeatherData({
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

      const expectedNearestPointIds = ['south-downs', 'new-forest', 'broads'];

      const nearestParkPoints = findNearestParkPoints({
        userCoordinate: testUserCoordinate,
        weatherData: testWeatherData,
      });

      const actualNearestPointIds = nearestParkPoints.map(
        ({ point }) => point.id,
      );

      expect(actualNearestPointIds).toEqual(expectedNearestPointIds);
    });

    it('keeps points with the same ID in different parks distinct', () => {
      const sharedPointId = 'shared-point';

      const southDownsPoint = createWeatherPoint(
        sharedPointId,
        51.6,
        -0.127758,
      );

      const newForestPoint = createWeatherPoint(sharedPointId, 51.7, -0.127758);

      const testWeatherData = createWeatherData({
        southDowns: createNationalPark('south-downs', [southDownsPoint]),
        newForest: createNationalPark('new-forest', [newForestPoint]),
      });

      const expectedNearestPoints = [southDownsPoint, newForestPoint];

      const nearestParkPoints = findNearestParkPoints({
        userCoordinate: testUserCoordinate,
        weatherData: testWeatherData,
      });

      const actualNearestPoints = nearestParkPoints.map(({ point }) => point);

      expect(actualNearestPoints).toEqual(expectedNearestPoints);
    });

    it('does not return a result for a park without locations', () => {
      const emptyParkPoints: ReadonlyArray<WeatherDataPoint> = [];

      const expectedNearestPointCount = 1;

      const expectedNearestParkId: WeatherDataNationalPark['id'] = 'new-forest';

      const testWeatherData = createWeatherData({
        southDowns: createNationalPark('south-downs', emptyParkPoints),
        newForest: createNationalPark('new-forest', [
          createWeatherPoint('new-forest', 51.7, -0.127758),
        ]),
      });

      const nearestParkPoints = findNearestParkPoints({
        userCoordinate: testUserCoordinate,
        weatherData: testWeatherData,
      });

      expect(nearestParkPoints).toHaveLength(expectedNearestPointCount);
      expect(nearestParkPoints[0].park.id).toBe(expectedNearestParkId);
    });
  });
});
