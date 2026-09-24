import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../logger-utils/createLogger.ts';
import { extractGeoLocationPoints } from '../../geo-location-data/extractGeoLocationPoints.ts';
import { geoLocationData } from '../../geo-location-data/geoLocationData.ts';
import { createWeatherData } from '../createWeatherData.ts';

vi.mock('../../../../logger-utils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
  },
}));

const geoLocationPoints = extractGeoLocationPoints(geoLocationData);

const temperatures = geoLocationPoints.map((_, index) => 10 + index);

describe('createWeatherData unit test cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('success test case', () => {
    it('should create weather data for all authored geographic locations using temperatures in point order', () => {
      const generatedAt = '2026-06-14T12:00:00.000Z';

      const result = createWeatherData({
        geoLocationData,
        temperatures,
        generatedAt,
      });

      assert(result.ok === true);

      const weatherDataPoints = Object.values(
        result.value.nationalParks,
      ).flatMap((nationalPark) => nationalPark.points);

      const weatherDataTemperatures = weatherDataPoints.map(
        (point) => point.weather.temperature.value,
      );

      const firstNorthYorkMoorsPoint =
        geoLocationData.nationalParks.northYorkMoors.points[0];

      const firstNorthYorkMoorsPointIndex = geoLocationPoints.indexOf(
        firstNorthYorkMoorsPoint,
      );

      expect(result.value.generatedAt).toBe(generatedAt);

      expect(Object.keys(result.value.nationalParks)).toEqual(
        Object.keys(geoLocationData.nationalParks),
      );

      expect(weatherDataTemperatures).toEqual(temperatures);

      expect(result.value.nationalParks.northYorkMoors.points[0]).toEqual({
        ...firstNorthYorkMoorsPoint,
        weather: {
          temperature: {
            value: temperatures[firstNorthYorkMoorsPointIndex],
            unit: 'celsius',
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
        mismatchedTemperatures: temperatures.slice(0, -1),
      },
      {
        temperatureCountDescription: 'too many',
        mismatchedTemperatures: [...temperatures, 17],
      },
    ])(
      'should log and return a failure when there are $temperatureCountDescription temperatures',
      ({ mismatchedTemperatures }) => {
        const result = createWeatherData({
          geoLocationData,
          temperatures: mismatchedTemperatures,
          generatedAt: '2026-06-14T12:00:00.000Z',
        });

        assert(result.ok === false && result.error instanceof Error);

        expect(result.error.message).toBe(
          'The number of temperatures does not match the number of geographic points',
        );

        expect(logger.error).toHaveBeenCalledWith(result.error.message, {
          error: result.error.message,
          geoLocationPointCount: geoLocationPoints.length,
          temperatureCount: mismatchedTemperatures.length,
        });
      },
    );

    it('should log and return a failure when the created weather data is invalid', () => {
      const invalidTemperatures = [...temperatures];

      invalidTemperatures[0] = Number.NaN;

      const result = createWeatherData({
        geoLocationData,
        temperatures: invalidTemperatures,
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
