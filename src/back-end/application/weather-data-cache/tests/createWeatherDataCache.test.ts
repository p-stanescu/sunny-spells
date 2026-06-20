import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../logger-utils/createLogger.ts';
import { getCurrentTemperaturesForCoordinates } from '../../../openMeteo/temperature/getCurrentTemperaturesForCoordinates.ts';
import { createWeatherDataCache } from '../createWeatherDataCache.ts';

vi.mock('../../../../logger-utils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
  },
}));

vi.mock(
  '../../../openMeteo/temperature/getCurrentTemperaturesForCoordinates.ts',
  () => ({
    getCurrentTemperaturesForCoordinates: vi.fn(),
  }),
);

describe('createWeatherDataCache unit test cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.useFakeTimers();

    vi.setSystemTime(new Date('2026-06-14T12:00:00.000Z'));
  });

  describe('success test case', () => {
    it('should create weather data and store it', async () => {
      const bucket = {
        put: vi.fn(),
      } as unknown as R2Bucket;

      const putToStorage = vi.fn().mockResolvedValue({
        ok: true,
        value: {
          key: 'geo-location-weather-data.json',
        },
      });

      vi.mocked(getCurrentTemperaturesForCoordinates).mockResolvedValue({
        ok: true,
        value: [14.1, 15, 16.2, 14.9, 15.1, 15.1, 14.8, 15.9],
      });

      const result = await createWeatherDataCache({
        putToStorage,
        bucket,
        key: 'geo-location-weather-data.json',
      });

      assert(result.ok === true);

      expect(getCurrentTemperaturesForCoordinates).toHaveBeenCalledTimes(1);

      expect(getCurrentTemperaturesForCoordinates).toHaveBeenCalledWith({
        coordinates: [
          { lat: 54.35857, lon: -0.66999 },
          { lat: 54.4877, lon: -0.6149 },
          { lat: 54.236, lon: -0.72 },
          { lat: 54.466, lon: -0.91 },
          { lat: 54.439, lon: -0.793 },
          { lat: 54.368, lon: -1.299 },
          { lat: 54.4003, lon: -0.7136 },
          { lat: 54.2469, lon: -1.0569 },
        ],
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
            value: 14.1,
            unit: 'celsius',
          },
        },
      });

      expect(putToStorage).toHaveBeenCalledTimes(1);

      expect(putToStorage).toHaveBeenCalledWith({
        bucket,
        key: 'geo-location-weather-data.json',
        value: result.value,
      });

      expect(logger.info).toHaveBeenCalledWith(
        'Successfully created and stored weather data cache',
        {
          generatedAt: '2026-06-14T12:00:00.000Z',
          coordinateCount: 8,
          key: 'geo-location-weather-data.json',
        },
      );
    });
  });

  describe('failure test cases', () => {
    it('should return a failure result when getting current temperatures fails', async () => {
      const bucket = {
        put: vi.fn(),
      } as unknown as R2Bucket;

      const putToStorage = vi.fn();

      const error = new Error('Open Meteo failed');

      vi.mocked(getCurrentTemperaturesForCoordinates).mockResolvedValue({
        ok: false,
        error,
      });

      const result = await createWeatherDataCache({
        putToStorage,
        bucket,
        key: 'geo-location-weather-data.json',
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      expect(putToStorage).not.toHaveBeenCalled();
    });

    it('should return a failure result when the number of temperatures does not match the number of coordinates', async () => {
      const bucket = {
        put: vi.fn(),
      } as unknown as R2Bucket;

      const putToStorage = vi.fn();

      vi.mocked(getCurrentTemperaturesForCoordinates).mockResolvedValue({
        ok: true,
        value: [14.1],
      });

      const result = await createWeatherDataCache({
        putToStorage,
        bucket,
        key: 'geo-location-weather-data.json',
      });

      assert(result.ok === false && result.error instanceof Error);

      expect(result.error.message).toBe(
        'The number of current temperatures does not match the number of geographic coordinates',
      );

      expect(putToStorage).not.toHaveBeenCalled();

      expect(logger.error).toHaveBeenCalledWith(
        'The number of current temperatures does not match the number of geographic coordinates',
        {
          coordinateCount: 8,
          currentTemperatureCount: 1,
          error: result.error,
        },
      );
    });

    it('should return a failure result when storing weather data fails', async () => {
      const bucket = {
        put: vi.fn(),
      } as unknown as R2Bucket;

      const error = new Error('R2 failed');

      const putToStorage = vi.fn().mockResolvedValue({
        ok: false,
        error,
      });

      vi.mocked(getCurrentTemperaturesForCoordinates).mockResolvedValue({
        ok: true,
        value: [14.1, 15, 16.2, 14.9, 15.1, 15.1, 14.8, 15.9],
      });

      const result = await createWeatherDataCache({
        putToStorage,
        bucket,
        key: 'geo-location-weather-data.json',
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      expect(putToStorage).toHaveBeenCalledTimes(1);
    });
  });
});
