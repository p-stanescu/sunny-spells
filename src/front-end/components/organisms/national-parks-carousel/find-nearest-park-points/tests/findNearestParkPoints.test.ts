import { describe, expect, it } from 'vitest';

import type { GeographicCoordinate } from '../../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type {
  GeoLocationWeatherData,
  WeatherDataNationalPark,
  WeatherDataPoint,
} from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { weatherData as fixtureWeatherData } from '../../../../../weather-data/weather-data-cache/tests/weatherDataCacheFixture.ts';
import { findNearestParkPoints } from '../findNearestParkPoints.ts';

describe('findNearestParkPoints unit test cases', () => {
  const testUserCoordinate: GeographicCoordinate = {
    lat: 51.507351,
    lon: -0.127758,
  };

  function createWeatherPoint(id: string, latitude: number): WeatherDataPoint {
    return {
      id,
      name: id,
      coordinate: {
        lat: latitude,
        lon: testUserCoordinate.lon,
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

  describe('success test case', () => {
    it('returns the three closest points even when they belong to the same park', () => {
      const testWeatherData = createWeatherData({
        southDowns: createNationalPark('south-downs', [
          createWeatherPoint('south-downs-second', 51.7),
          createWeatherPoint('south-downs-nearest', 51.6),
          createWeatherPoint('south-downs-third', 51.8),
        ]),
        newForest: createNationalPark('new-forest', [
          createWeatherPoint('new-forest-nearest', 51.9),
          createWeatherPoint('new-forest-farther', 52.4),
        ]),
        broads: createNationalPark('broads', [
          createWeatherPoint('broads-nearest', 52),
        ]),
        dartmoor: createNationalPark('dartmoor', [
          createWeatherPoint('dartmoor-nearest', 53),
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

      const actualNearestParkPoints = findNearestParkPoints({
        userCoordinate: testUserCoordinate,
        weatherData: testWeatherData,
      });

      const actualNearestParkPointIds = actualNearestParkPoints.map(
        ({ park, point }) => ({
          parkId: park.id,
          pointId: point.id,
        }),
      );

      expect(actualNearestParkPointIds).toStrictEqual(
        expectedNearestParkPointIds,
      );
      expect(actualNearestParkPoints[0].park).toBe(expectedNearestPark);
      expect(actualNearestParkPoints[0].point).toBe(expectedNearestPoint);
    });

    it('returns the three closest points across different parks', () => {
      const testWeatherData = createWeatherData({
        southDowns: createNationalPark('south-downs', [
          createWeatherPoint('south-downs', 51.6),
        ]),
        newForest: createNationalPark('new-forest', [
          createWeatherPoint('new-forest', 51.7),
        ]),
        broads: createNationalPark('broads', [
          createWeatherPoint('broads', 51.8),
        ]),
        dartmoor: createNationalPark('dartmoor', [
          createWeatherPoint('dartmoor', 51.9),
        ]),
      });

      const expectedNearestPointIds = ['south-downs', 'new-forest', 'broads'];

      const actualNearestPointIds = findNearestParkPoints({
        userCoordinate: testUserCoordinate,
        weatherData: testWeatherData,
      }).map(({ point }) => point.id);

      expect(actualNearestPointIds).toEqual(expectedNearestPointIds);
    });

    it('keeps points with the same ID in different parks distinct', () => {
      const sharedPointId = 'shared-point';

      const southDownsPoint = createWeatherPoint(sharedPointId, 51.6);

      const newForestPoint = createWeatherPoint(sharedPointId, 51.7);

      const testWeatherData = createWeatherData({
        southDowns: createNationalPark('south-downs', [southDownsPoint]),
        newForest: createNationalPark('new-forest', [newForestPoint]),
      });

      const expectedNearestPoints = [southDownsPoint, newForestPoint];

      const actualNearestPoints = findNearestParkPoints({
        userCoordinate: testUserCoordinate,
        weatherData: testWeatherData,
      }).map(({ point }) => point);

      expect(actualNearestPoints).toEqual(expectedNearestPoints);
    });

    it('does not return a result for a park without locations', () => {
      const emptyParkPoints: ReadonlyArray<WeatherDataPoint> = [];

      const expectedNearestPointCount = 1;

      const expectedNearestParkId: WeatherDataNationalPark['id'] = 'new-forest';

      const testWeatherData = createWeatherData({
        southDowns: createNationalPark('south-downs', emptyParkPoints),
        newForest: createNationalPark('new-forest', [
          createWeatherPoint('new-forest', 51.7),
        ]),
      });

      const actualNearestParkPoints = findNearestParkPoints({
        userCoordinate: testUserCoordinate,
        weatherData: testWeatherData,
      });

      expect(actualNearestParkPoints).toHaveLength(expectedNearestPointCount);
      expect(actualNearestParkPoints[0].park.id).toBe(expectedNearestParkId);
    });
  });
});
