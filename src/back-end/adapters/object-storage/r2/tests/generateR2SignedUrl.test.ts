import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../../shared-utils/logger/createLogger.ts';
import { generateR2SignedUrl } from '../generateR2SignedUrl.ts';

vi.mock('../../../../../shared-utils/logger/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
  },
}));

describe('generateR2SignedUrl', () => {
  const testWeatherDataCacheObjectKey = 'test-weather-data.json';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('success test case', () => {
    it('should generate a temporary signed GET URL for an R2 object', async () => {
      const result = await generateR2SignedUrl({
        CLOUDFLARE_ACCOUNT_ID: 'test-account-id',
        R2_ACCESS_KEY_ID: 'test-access-key-id',
        R2_SECRET_ACCESS_KEY: 'test-secret-access-key',
        WEATHER_DATA_BUCKET_NAME: 'test-weather-data',
        WEATHER_DATA_CACHE_OBJECT_KEY: testWeatherDataCacheObjectKey,
      });

      assert(result.ok === true);

      const signedUrl = new URL(result.value.url);

      expect(signedUrl.origin).toBe(
        'https://test-account-id.r2.cloudflarestorage.com',
      );
      expect(signedUrl.pathname).toBe(
        `/test-weather-data/${testWeatherDataCacheObjectKey}`,
      );
      expect(signedUrl.searchParams.get('X-Amz-Algorithm')).toBe(
        'AWS4-HMAC-SHA256',
      );
      expect(signedUrl.searchParams.get('X-Amz-Expires')).toBe('21600');
      expect(signedUrl.searchParams.get('X-Amz-Signature')).toMatch(
        /^[a-f\d]{64}$/,
      );
      expect(Date.parse(result.value.expiresAt)).not.toBeNaN();
    });
  });

  describe('failure test cases', () => {
    it('should log and return a failure when URL construction throws', async () => {
      const result = await generateR2SignedUrl({
        CLOUDFLARE_ACCOUNT_ID: '%',
        R2_ACCESS_KEY_ID: 'test-access-key-id',
        R2_SECRET_ACCESS_KEY: 'test-secret-access-key',
        WEATHER_DATA_BUCKET_NAME: 'test-weather-data',
        WEATHER_DATA_CACHE_OBJECT_KEY: testWeatherDataCacheObjectKey,
      });

      assert(result.ok === false);

      expect(logger.error).toHaveBeenCalledWith(
        'Unexpected error in generateR2SignedUrl',
        { error: result.error },
      );
    });
  });
});
