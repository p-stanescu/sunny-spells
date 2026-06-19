import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../logger-utils/createLogger.ts';
import { putJsonToR2 } from '../putJsonToR2.ts';

vi.mock('../../../../logger-utils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
  },
}));

describe('putJsonToR2 unit test cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('success test case', () => {
    it('should put a JSON object into R2', async () => {
      const bucket = {
        put: vi.fn().mockResolvedValue(undefined),
      } as unknown as R2Bucket;

      const value = {
        message: 'hello',
        count: 1,
      };

      const result = await putJsonToR2({
        bucket,
        key: 'weather/geo-location-weather-data.json',
        value,
      });

      assert(result.ok === true);

      expect(result.value).toEqual({
        key: 'weather/geo-location-weather-data.json',
      });

      expect(bucket.put).toHaveBeenCalledTimes(1);

      expect(bucket.put).toHaveBeenCalledWith(
        'weather/geo-location-weather-data.json',
        JSON.stringify(value),
        {
          httpMetadata: {
            contentType: 'application/json',
          },
        },
      );

      expect(logger.info).toHaveBeenCalledWith(
        'Successfully put JSON object to R2',
        {
          key: 'weather/geo-location-weather-data.json',
        },
      );
    });
  });

  describe('failure test cases', () => {
    it('should return a failure result when input validation fails', async () => {
      const bucket = {
        put: vi.fn(),
      } as unknown as R2Bucket;

      const result = await putJsonToR2({
        bucket,
        key: '',
        value: {
          message: 'hello',
        },
      });

      assert(result.ok === false && result.error instanceof Error);

      expect(bucket.put).not.toHaveBeenCalled();

      expect(logger.error).toHaveBeenCalledWith(
        'Input failed validation against PutJsonToR2ArgsSchema',
        {
          error: result.error.message,
        },
      );
    });

    it('should return a failure result when R2 throws', async () => {
      const error = new Error('R2 put failed');

      const bucket = {
        put: vi.fn().mockRejectedValue(error),
      } as unknown as R2Bucket;

      const result = await putJsonToR2({
        bucket,
        key: 'weather/geo-location-weather-data.json',
        value: {
          message: 'hello',
        },
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      expect(bucket.put).toHaveBeenCalledTimes(1);

      expect(logger.error).toHaveBeenCalledWith(
        'Unexpected error in putJsonToR2',
        {
          error,
          key: 'weather/geo-location-weather-data.json',
        },
      );
    });
  });
});
