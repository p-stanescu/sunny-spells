import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../../shared-utils/logger/createLogger.ts';
import { createWeatherDataTestData } from '../../../../application/weather-data-cache/tests/createWeatherDataTestData.ts';
import { putJsonToR2 } from '../putJsonToR2.ts';

vi.mock('../../../../../shared-utils/logger/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
  },
}));

const weatherData = createWeatherDataTestData('2026-08-15T12:00:00.000Z');

describe('putJsonToR2 unit test cases', () => {
  const testObjectKey = 'test-weather-data.json';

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
          key: testObjectKey,
        },
        weatherData,
      );

      assert(result.ok === true);

      expect(result.value).toBeNull();

      expect(bucket.put).toHaveBeenCalledTimes(1);

      expect(bucket.put).toHaveBeenCalledWith(
        testObjectKey,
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
          key: testObjectKey,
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
          key: testObjectKey,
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
          key: testObjectKey,
        },
      );
    });
  });
});
