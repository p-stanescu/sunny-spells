// @vitest-environment node

import { assert, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTestHarness } from 'wrangler';

import { logger } from '../../../../../shared-utils/logger/createLogger.ts';
import { createWeatherDataTestData } from '../../../../application/weather-data-cache/tests/createWeatherDataTestData.ts';
import type { WeatherDataCacheJobEnvironment } from '../../../../workers/types/weatherDataCacheJobTypes.ts';
import { generateR2SignedUrl } from '../generateR2SignedUrl.ts';
import type { GenerateR2SignedUrlEnvironment } from '../types/r2StorageTypes.ts';

vi.mock('../../../../../shared-utils/logger/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
  },
}));

describe('generateR2SignedUrl', () => {
  const testWeatherDataCacheObjectKey = 'test-weather-data.json';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('success test case', () => {
    it('downloads an R2 object using a temporary signed GET URL', async ({
      onTestFinished,
    }) => {
      const testServer = createTestHarness({
        workers: [
          {
            configPath: 'wrangler.local.jsonc',
            vars: { API_BASE_PATH: '/test' },
          },
        ],
      });
      onTestFinished(() => testServer.close());

      const { url } = await testServer.listen();

      const env = await testServer
        .getWorker<
          WeatherDataCacheJobEnvironment & GenerateR2SignedUrlEnvironment
        >()
        .getEnv();

      const weatherData = createWeatherDataTestData();
      await env.WEATHER_DATA_BUCKET.put(
        testWeatherDataCacheObjectKey,
        JSON.stringify(weatherData),
      );

      const result = await generateR2SignedUrl({
        ...env,
        R2_ENDPOINT: `${url.origin}/cdn-cgi/local/r2/s3`,
        WEATHER_DATA_CACHE_OBJECT_KEY: testWeatherDataCacheObjectKey,
      });

      assert(result.ok === true);

      const signedUrl = new URL(result.value.url);

      expect(signedUrl.origin).toBe(url.origin);
      expect(signedUrl.searchParams.get('X-Amz-Expires')).toBe('21600');
      expect(Date.parse(result.value.expiresAt)).toBeGreaterThan(Date.now());

      const download = await fetch(signedUrl);
      expect(download.status).toBe(200);
      expect(await download.json()).toStrictEqual(weatherData);
    });
  });

  describe('failure test cases', () => {
    it('should log and return a failure when URL construction throws', async () => {
      const result = await generateR2SignedUrl({
        R2_ENDPOINT: 'invalid endpoint',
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
