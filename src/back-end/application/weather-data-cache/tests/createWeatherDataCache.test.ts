import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../logger-utils/createLogger.ts';
import { geoLocationData } from '../../geo-location-data/geoLocationData.ts';
import { createWeatherDataCache } from '../createWeatherDataCache.ts';
import { extractCoordinates } from '../extractCoordinates.ts';
import { extractGeoLocationPoints } from '../extractGeoLocationPoints.ts';
import type { GetTemperaturesForCoordinates } from '../types/createWeatherDataCacheTypes.ts';

vi.mock('../../../../logger-utils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
  },
}));

const getTemperaturesForCoordinates = vi.fn<GetTemperaturesForCoordinates>();

const weatherCoordinates = extractCoordinates(
  extractGeoLocationPoints(geoLocationData),
);

const temperatureValues = weatherCoordinates.map(
  (_coordinate, index) => 14.1 + index / 10,
);

const fylingdalesTemperatureValue =
  temperatureValues[
    weatherCoordinates.findIndex(
      (coordinate) =>
        coordinate.lat === 54.35857 && coordinate.lon === -0.66999,
    )
  ];

describe('createWeatherDataCache unit test cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.useFakeTimers();

    vi.setSystemTime(new Date('2026-06-14T12:00:00.000Z'));
  });

  describe('success test case', () => {
    it('should create weather data and store it', async () => {
      const putToStorage = vi.fn().mockResolvedValue({
        ok: true,
        value: null,
      });

      vi.mocked(getTemperaturesForCoordinates).mockResolvedValue({
        ok: true,
        value: temperatureValues,
      });

      const result = await createWeatherDataCache({
        getTemperaturesForCoordinates,
        putToStorage,
      });

      assert(result.ok === true);

      expect(getTemperaturesForCoordinates).toHaveBeenCalledTimes(1);

      expect(getTemperaturesForCoordinates).toHaveBeenCalledWith({
        coordinates: weatherCoordinates,
      });

      expect(result.value.generatedAt).toBe('2026-06-14T12:00:00.000Z');

      expect(result.value.nationalParks.northYorkMoors.points).toHaveLength(8);

      expect(result.value.nationalParks.northYorkMoors.points[0]).toEqual({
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
            value: fylingdalesTemperatureValue,
            unit: 'celsius',
          },
        },
      });

      expect(putToStorage).toHaveBeenCalledTimes(1);

      expect(putToStorage).toHaveBeenCalledWith({
        objectData: result.value,
      });

      expect(logger.info).toHaveBeenCalledWith(
        'Successfully created and stored weather data cache',
        {
          generatedAt: '2026-06-14T12:00:00.000Z',
          coordinateCount: weatherCoordinates.length,
        },
      );
    });
  });

  describe('failure test cases', () => {
    it('should return a failure result when getting temperatures fails', async () => {
      const putToStorage = vi.fn();

      const error = new Error('Open Meteo failed');

      vi.mocked(getTemperaturesForCoordinates).mockResolvedValue({
        ok: false,
        error,
      });

      const result = await createWeatherDataCache({
        getTemperaturesForCoordinates,
        putToStorage,
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      expect(putToStorage).not.toHaveBeenCalled();
    });

    it('should return a failure result when the number of temperatures does not match the number of coordinates', async () => {
      const putToStorage = vi.fn();

      vi.mocked(getTemperaturesForCoordinates).mockResolvedValue({
        ok: true,
        value: [14.1],
      });

      const result = await createWeatherDataCache({
        getTemperaturesForCoordinates,
        putToStorage,
      });

      assert(result.ok === false && result.error instanceof Error);

      expect(result.error.message).toBe(
        'The number of temperatures does not match the number of geographic coordinates',
      );

      expect(putToStorage).not.toHaveBeenCalled();

      expect(logger.error).toHaveBeenCalledWith(
        'The number of temperatures does not match the number of geographic coordinates',
        {
          coordinateCount: weatherCoordinates.length,
          temperatureCount: 1,
          error: result.error,
        },
      );
    });

    it('should return a failure result when the generated weather data is invalid', async () => {
      const putToStorage = vi.fn();

      const invalidTemperatureValues = [...temperatureValues];

      invalidTemperatureValues[0] = Number.NaN;

      vi.mocked(getTemperaturesForCoordinates).mockResolvedValue({
        ok: true,
        value: invalidTemperatureValues,
      });

      const result = await createWeatherDataCache({
        getTemperaturesForCoordinates,
        putToStorage,
      });

      assert(result.ok === false && result.error instanceof Error);

      expect(putToStorage).not.toHaveBeenCalled();

      expect(logger.error).toHaveBeenCalledWith(
        'Weather data creation failed validation',
        {
          error: result.error.message,
        },
      );
    });

    it('should return a failure result when storing weather data fails', async () => {
      const error = new Error('R2 failed');

      const putToStorage = vi.fn().mockResolvedValue({
        ok: false,
        error,
      });

      vi.mocked(getTemperaturesForCoordinates).mockResolvedValue({
        ok: true,
        value: temperatureValues,
      });

      const result = await createWeatherDataCache({
        getTemperaturesForCoordinates,
        putToStorage,
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      expect(putToStorage).toHaveBeenCalledTimes(1);
    });
  });
});
