import { beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../shared-utils/logger/createLogger.ts';
import { putJsonToR2 } from '../../adapters/object-storage/r2/putJsonToR2.ts';
import { getTemperaturesForCoordinates } from '../../adapters/openMeteo/temperature/getTemperaturesForCoordinates.ts';
import { createWeatherDataCache } from '../../application/weather-data-cache/createWeatherDataCache.ts';
import { createWeatherDataTestData } from '../../application/weather-data-cache/tests/createWeatherDataTestData.ts';
import cloudflareWeatherDataCacheWorker, {
  weatherDataCacheWorker,
} from '../weatherDataCacheWorker.ts';

vi.mock('../../../shared-utils/logger/createLogger.ts', () => ({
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

vi.mock('../../adapters/object-storage/r2/putJsonToR2.ts', () => ({
  putJsonToR2: vi.fn(),
}));

describe('weatherDataCacheWorker unit test cases', () => {
  const testWeatherDataCacheObjectKey = 'test-weather-data.json';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('success test cases', () => {
    it('should create the weather data cache and log success', async () => {
      const bucket = {
        put: vi.fn(),
      } as unknown as R2Bucket;

      const env = {
        WEATHER_DATA_BUCKET: bucket,
        WEATHER_DATA_CACHE_OBJECT_KEY: testWeatherDataCacheObjectKey,
      };

      const weatherData = createWeatherDataTestData('2026-06-20T12:00:00.000Z');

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

      await putToStorage(weatherData);

      expect(putJsonToR2).toHaveBeenCalledWith(
        {
          bucket,
          key: testWeatherDataCacheObjectKey,
        },
        weatherData,
      );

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
    it('logs and rejects a missing storage binding before fetching data', async () => {
      const error = new Error('WEATHER_DATA_BUCKET binding is required.');

      await expect(
        weatherDataCacheWorker(
          {
            scheduledTime: Date.parse('2026-06-20T06:00:00Z'),
          } as ScheduledController,
          {
            WEATHER_DATA_BUCKET: undefined as unknown as R2Bucket,
            WEATHER_DATA_CACHE_OBJECT_KEY: testWeatherDataCacheObjectKey,
          },
          {} as ExecutionContext,
        ),
      ).rejects.toStrictEqual(error);

      expect(createWeatherDataCache).not.toHaveBeenCalled();

      expect(logger.error).toHaveBeenCalledWith(
        'Weather data cache job failed',
        { error },
      );

      expect(logger.info).not.toHaveBeenCalled();
    });
    it('should log and throw a weather data cache failure', async () => {
      const bucket = {
        put: vi.fn(),
      } as unknown as R2Bucket;

      const env = {
        WEATHER_DATA_BUCKET: bucket,
        WEATHER_DATA_CACHE_OBJECT_KEY: testWeatherDataCacheObjectKey,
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
        { error },
      );
      expect(logger.info).not.toHaveBeenCalled();
    });
  });
});
