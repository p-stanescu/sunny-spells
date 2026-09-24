import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../logger-utils/createLogger.ts';
import { createWeatherData } from '../createWeatherData.ts';
import {
  geoLocationDataStub,
  invalidGeoLocationDataStub,
} from './testdata/geoLocationTestData.ts';

vi.mock('../../../../logger-utils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
  },
}));

describe('createWeatherData unit test cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('success test case', () => {
    it('should create weather data for geographic locations using temperatures in point order', () => {
      const temperatures = [14.1, 15, 16.2];

      const generatedAt = '2026-06-14T12:00:00.000Z';

      const result = createWeatherData({
        geoLocationData: geoLocationDataStub,
        temperatures,
        generatedAt,
      });

      assert(result.ok === true);

      expect(result.value).toEqual({
        generatedAt,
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
                    value: 14.1,
                    unit: 'celsius',
                  },
                },
              },
              {
                id: 'whitby',
                name: 'Whitby',
                coordinate: {
                  lat: 54.4877,
                  lon: -0.6149,
                },
                type: 'settlement',
                zone: 'north-east',
                populationRank: 1,
                weather: {
                  temperature: {
                    value: 15,
                    unit: 'celsius',
                  },
                },
              },
            ],
          },
          broads: {
            id: 'broads',
            name: 'The Broads',
            designation: 'national-park',
            points: [
              {
                id: 'wroxham',
                name: 'Wroxham',
                coordinate: {
                  lat: 52.706,
                  lon: 1.409,
                },
                type: 'settlement',
                zone: 'central',
                populationRank: 1,
                weather: {
                  temperature: {
                    value: 16.2,
                    unit: 'celsius',
                  },
                },
              },
            ],
          },
        },
      });

      expect(logger.error).not.toHaveBeenCalled();
    });
  });

  describe('failure test cases', () => {
    it.each([
      {
        temperatureCountDescription: 'too few',
        temperatures: [14.1, 15],
      },
      {
        temperatureCountDescription: 'too many',
        temperatures: [14.1, 15, 16.2, 17],
      },
    ])(
      'should log and return a failure when there are $temperatureCountDescription temperatures',
      ({ temperatures }) => {
        const result = createWeatherData({
          geoLocationData: geoLocationDataStub,
          temperatures,
          generatedAt: '2026-06-14T12:00:00.000Z',
        });

        assert(result.ok === false && result.error instanceof Error);

        expect(result.error.message).toBe(
          'The number of temperatures does not match the number of geographic points',
        );

        expect(logger.error).toHaveBeenCalledWith(result.error.message, {
          error: result.error.message,
          geoLocationPointCount: 3,
          temperatureCount: temperatures.length,
        });
      },
    );

    it('should log and return a failure when the created weather data is invalid', () => {
      const result = createWeatherData({
        geoLocationData: invalidGeoLocationDataStub,
        temperatures: [Number.NaN],
        generatedAt: '2026-06-14T12:00:00.000Z',
      });

      assert(result.ok === false && result.error instanceof Error);

      expect(logger.error).toHaveBeenCalledWith(
        'Weather data creation failed validation',
        {
          error: result.error.message,
        },
      );
    });
  });
});
