import { beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../logger-utils/createLogger.ts';
import { createWeatherDataCache } from '../../application/weather-data-cache/createWeatherDataCache.ts';
import { putJsonToR2 } from '../../object-storage/r2/putJsonToR2.ts';
import { getTemperaturesForCoordinates } from '../../openMeteo/temperature/getTemperaturesForCoordinates.ts';
import cloudflareWeatherDataCacheWorker, {
  weatherDataCacheWorker,
} from '../weatherDataCacheWorker.ts';

vi.mock('../../../logger-utils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
  },
}));

vi.mock(
  '../../application/weather-data-cache/createWeatherDataCache.ts',
  () => ({
    createWeatherDataCache: vi.fn(),
  }),
);

vi.mock('../../object-storage/r2/putJsonToR2.ts', () => ({
  putJsonToR2: vi.fn(),
}));

describe('weatherDataCacheWorker unit test cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('success test cases', () => {
    it('skips the other UTC trigger without fetching or writing data', async () => {
      await weatherDataCacheWorker(
        {
          scheduledTime: Date.parse('2026-06-20T07:00:00Z'),
        } as ScheduledController,
        {
          WEATHER_DATA_BUCKET: { put: vi.fn() } as unknown as R2Bucket,
          WEATHER_CACHE_LOCAL_HOUR: '7',
        },
        {} as ExecutionContext,
      );
      expect(createWeatherDataCache).not.toHaveBeenCalled();
      expect(putJsonToR2).not.toHaveBeenCalled();
    });
    it('should create the weather data cache and log success', async () => {
      const bucket = {
        put: vi.fn(),
      } as unknown as R2Bucket;

      const env = {
        WEATHER_DATA_BUCKET: bucket,
        WEATHER_CACHE_LOCAL_HOUR: '7',
      };

      const weatherData = {
        generatedAt: '2026-06-20T12:00:00.000Z',
        nationalParks: {},
      };

      vi.mocked(createWeatherDataCache).mockResolvedValue({
        ok: true,
        value: weatherData,
      });

      vi.mocked(putJsonToR2).mockResolvedValue({
        ok: true,
        value: null,
      });

      await weatherDataCacheWorker(
        {
          scheduledTime: Date.parse('2026-06-20T06:00:00Z'),
        } as ScheduledController,
        env,
        {} as ExecutionContext,
      );

      expect(createWeatherDataCache).toHaveBeenCalledTimes(1);

      expect(createWeatherDataCache).toHaveBeenCalledWith({
        getTemperaturesForCoordinates,
        putToStorage: expect.any(Function),
      });

      const { putToStorage } = vi.mocked(createWeatherDataCache).mock
        .calls[0][0];

      await putToStorage({
        objectData: weatherData,
      });

      expect(putJsonToR2).toHaveBeenCalledWith({
        bucket,
        key: 'geo-location-weather-data.json',
        objectData: weatherData,
      });

      expect(logger.info).toHaveBeenCalledWith(
        'Weather data cache job completed successfully',
      );

      expect(logger.error).not.toHaveBeenCalled();
    });

    it('should expose the scheduled handler as the default Cloudflare Worker export', () => {
      expect(cloudflareWeatherDataCacheWorker.scheduled).toBe(
        weatherDataCacheWorker,
      );
    });
  });

  describe('failure test cases', () => {
    it('rejects a missing storage binding before fetching data', async () => {
      await expect(
        weatherDataCacheWorker(
          {
            scheduledTime: Date.parse('2026-06-20T06:00:00Z'),
          } as ScheduledController,
          {
            WEATHER_DATA_BUCKET: undefined as unknown as R2Bucket,
            WEATHER_CACHE_LOCAL_HOUR: '7',
          },
          {} as ExecutionContext,
        ),
      ).rejects.toThrow('WEATHER_DATA_BUCKET binding is required.');
      expect(createWeatherDataCache).not.toHaveBeenCalled();
    });
    it('should log and throw when creating the weather data cache fails', async () => {
      const bucket = {
        put: vi.fn(),
      } as unknown as R2Bucket;

      const env = {
        WEATHER_DATA_BUCKET: bucket,
        WEATHER_CACHE_LOCAL_HOUR: '7',
      };

      const error = new Error('Weather data cache failed');

      vi.mocked(createWeatherDataCache).mockResolvedValue({
        ok: false,
        error,
      });

      await expect(
        weatherDataCacheWorker(
          {
            scheduledTime: Date.parse('2026-06-20T06:00:00Z'),
          } as ScheduledController,
          env,
          {} as ExecutionContext,
        ),
      ).rejects.toBe(error);

      expect(createWeatherDataCache).toHaveBeenCalledTimes(1);

      expect(createWeatherDataCache).toHaveBeenCalledWith({
        getTemperaturesForCoordinates,
        putToStorage: expect.any(Function),
      });

      expect(logger.error).toHaveBeenCalledWith(
        'Weather data cache job failed',
        {
          error,
        },
      );

      expect(logger.info).not.toHaveBeenCalled();
    });
  });
});
