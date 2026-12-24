// @vitest-environment node

import {
  assert,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import { getPlatformProxy } from 'wrangler';

import { logger } from '../../../../../shared-utils/logger/createLogger.ts';
import { createWeatherDataTestData } from '../../../../application/weather-data-cache/tests/createWeatherDataTestData.ts';
import type { WeatherDataCacheJobEnvironment } from '../../../../workers/types/weatherDataCacheJobTypes.ts';
import { putJsonToR2 } from '../putJsonToR2.ts';

vi.mock('../../../../../shared-utils/logger/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
  },
}));

const weatherData = createWeatherDataTestData('2026-08-15T12:00:00.000Z');

describe('putJsonToR2', () => {
  let bucket: R2Bucket;

  beforeAll(async () => {
    const { env, dispose } =
      await getPlatformProxy<WeatherDataCacheJobEnvironment>({
        configPath: 'wrangler.local.jsonc',
        envFiles: [],
        remoteBindings: false,
        persist: false,
      });

    bucket = env.WEATHER_DATA_BUCKET;
    return dispose;
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('success test case', () => {
    it('stores weather data as JSON in R2', async () => {
      const key = 'test-weather-data.json';

      const result = await putJsonToR2({ bucket, key }, weatherData);
      expect(result).toStrictEqual({ ok: true, value: null });

      const storedObject = await bucket.get(key);
      assert(storedObject);
      expect(storedObject.httpMetadata?.contentType).toBe('application/json');
      expect(await storedObject.json()).toStrictEqual(weatherData);

      expect(logger.info).toHaveBeenCalledWith(
        'Successfully put JSON object to R2',
        { key },
      );
    });
  });

  describe('failure test cases', () => {
    it('returns a failure when R2 rejects an oversized object key', async () => {
      const oversizedKey = 'a'.repeat(1025);

      const result = await putJsonToR2(
        { bucket, key: oversizedKey },
        weatherData,
      );
      assert(result.ok === false);
      expect(logger.error).toHaveBeenCalledWith(
        'Unexpected error in putJsonToR2',
        { error: result.error, key: oversizedKey },
      );
    });
  });
});
