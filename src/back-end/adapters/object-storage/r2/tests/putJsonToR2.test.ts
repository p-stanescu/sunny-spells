import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../../logger-utils/createLogger.ts';
import type { GeoLocationWeatherData } from '../../../../application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { putJsonToR2 } from '../putJsonToR2.ts';
import { WEATHER_DATA_CACHE_OBJECT_KEY } from '../weatherDataCacheObjectKey.ts';

vi.mock('../../../../../logger-utils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
  },
}));

const weatherData: GeoLocationWeatherData = {
  generatedAt: '2026-08-15T12:00:00.000Z',
  nationalParks: {},
};

describe('putJsonToR2 unit test cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('success test case', () => {
    it('should put weather data into R2', async () => {
      const bucket = {
        put: vi.fn().mockResolvedValue(undefined),
      } as unknown as R2Bucket;

      const result = await putJsonToR2(
        {
          bucket,
          key: WEATHER_DATA_CACHE_OBJECT_KEY,
        },
        weatherData,
      );

      assert(result.ok === true);

      expect(result.value).toBeNull();

      expect(bucket.put).toHaveBeenCalledTimes(1);

      expect(bucket.put).toHaveBeenCalledWith(
        WEATHER_DATA_CACHE_OBJECT_KEY,
        JSON.stringify(weatherData),
        {
          httpMetadata: {
            contentType: 'application/json',
          },
        },
      );

      expect(logger.info).toHaveBeenCalledWith(
        'Successfully put JSON object to R2',
        {
          key: WEATHER_DATA_CACHE_OBJECT_KEY,
        },
      );
    });
  });

  describe('failure test cases', () => {
    it('should return a failure result when R2 throws', async () => {
      const error = new Error('Test R2 put failed error');

      const bucket = {
        put: vi.fn().mockRejectedValue(error),
      } as unknown as R2Bucket;

      const result = await putJsonToR2(
        {
          bucket,
          key: WEATHER_DATA_CACHE_OBJECT_KEY,
        },
        weatherData,
      );

      assert(result.ok === false);

      expect(result.error).toBe(error);

      expect(bucket.put).toHaveBeenCalledTimes(1);

      expect(logger.error).toHaveBeenCalledWith(
        'Unexpected error in putJsonToR2',
        {
          error,
          key: WEATHER_DATA_CACHE_OBJECT_KEY,
        },
      );
    });
  });
});
