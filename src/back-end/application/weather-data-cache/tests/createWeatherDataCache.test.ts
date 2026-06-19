import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../logger-utils/createLogger.ts';
import { putJsonToR2 } from '../../../object-storage/r2/putJsonToR2.ts';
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

vi.mock('../../../object-storage/r2/putJsonToR2.ts', () => ({
  putJsonToR2: vi.fn(),
}));

describe('createWeatherDataCache unit test cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.useFakeTimers();

    vi.setSystemTime(new Date('2026-06-14T12:00:00.000Z'));
  });

  describe('success test case', () => {
    it('should create weather data and store it in R2', async () => {
      const bucket = {
        put: vi.fn(),
      } as unknown as R2Bucket;

      vi.mocked(getCurrentTemperaturesForCoordinates).mockResolvedValue({
        ok: true,
        value: [14.1, 15, 16.2, 14.9, 15.1, 15.1, 14.8, 15.9],
      });

      vi.mocked(putJsonToR2).mockResolvedValue({
        ok: true,
        value: {
          key: 'geo-location-weather-data.json',
        },
      });

      const result = await createWeatherDataCache({
        bucket,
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

      expect(putJsonToR2).toHaveBeenCalledTimes(1);

      expect(putJsonToR2).toHaveBeenCalledWith({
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

      const error = new Error('Open Meteo failed');

      vi.mocked(getCurrentTemperaturesForCoordinates).mockResolvedValue({
        ok: false,
        error,
      });

      const result = await createWeatherDataCache({
        bucket,
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      expect(putJsonToR2).not.toHaveBeenCalled();
    });

    it('should return a failure result when the number of temperatures does not match the number of coordinates', async () => {
      const bucket = {
        put: vi.fn(),
      } as unknown as R2Bucket;

      vi.mocked(getCurrentTemperaturesForCoordinates).mockResolvedValue({
        ok: true,
        value: [14.1],
      });

      const result = await createWeatherDataCache({
        bucket,
      });

      assert(result.ok === false && result.error instanceof Error);

      expect(result.error.message).toBe(
        'The number of current temperatures does not match the number of geographic coordinates',
      );

      expect(putJsonToR2).not.toHaveBeenCalled();

      expect(logger.error).toHaveBeenCalledWith(
        'The number of current temperatures does not match the number of geographic coordinates',
        {
          coordinateCount: 8,
          currentTemperatureCount: 1,
          error: result.error,
        },
      );
    });

    it('should return a failure result when storing weather data in R2 fails', async () => {
      const bucket = {
        put: vi.fn(),
      } as unknown as R2Bucket;

      const error = new Error('R2 failed');

      vi.mocked(getCurrentTemperaturesForCoordinates).mockResolvedValue({
        ok: true,
        value: [14.1, 15, 16.2, 14.9, 15.1, 15.1, 14.8, 15.9],
      });

      vi.mocked(putJsonToR2).mockResolvedValue({
        ok: false,
        error,
      });

      const result = await createWeatherDataCache({
        bucket,
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      expect(putJsonToR2).toHaveBeenCalledTimes(1);
    });
  });
});
