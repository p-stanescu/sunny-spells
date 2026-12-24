import { beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../shared-utils/logger/createLogger.ts';
import { getTemperaturesForCoordinates } from '../../adapters/openMeteo/temperature/getTemperaturesForCoordinates.ts';
import { weatherDataCacheWorker } from '../weatherDataCacheWorker.ts';

vi.mock('../../../shared-utils/logger/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
  },
}));

vi.mock(
  '../../adapters/openMeteo/temperature/getTemperaturesForCoordinates.ts',
  () => ({
    getTemperaturesForCoordinates: vi.fn(),
  }),
);

describe('weatherDataCacheWorker failure cases', () => {
  const controller: ScheduledController = {
    scheduledTime: Date.parse('2026-06-20T07:00:00Z'),
    cron: '0 7 * * *',
    noRetry: vi.fn(),
  };

  const testWeatherDataCacheObjectKey = 'test-weather-data.json';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('logs and rejects a missing storage binding before fetching data', async () => {
    const error = new Error('WEATHER_DATA_BUCKET binding is required.');

    await expect(
      weatherDataCacheWorker(controller, {
        WEATHER_DATA_BUCKET: undefined as unknown as R2Bucket,
        WEATHER_DATA_CACHE_OBJECT_KEY: testWeatherDataCacheObjectKey,
      }),
    ).rejects.toStrictEqual(error);

    expect(getTemperaturesForCoordinates).not.toHaveBeenCalled();
    expect(logger.error).toHaveBeenCalledWith('Weather data cache job failed', {
      error,
    });
    expect(logger.info).not.toHaveBeenCalled();
  });

  it('logs and rethrows a failure to fetch temperatures', async () => {
    const error = new Error('Failed to fetch temperatures');

    vi.mocked(getTemperaturesForCoordinates).mockResolvedValueOnce({
      ok: false,
      error,
    });

    await expect(
      weatherDataCacheWorker(controller, {
        WEATHER_DATA_BUCKET: {} as R2Bucket,
        WEATHER_DATA_CACHE_OBJECT_KEY: testWeatherDataCacheObjectKey,
      }),
    ).rejects.toBe(error);

    expect(logger.error).toHaveBeenCalledWith('Weather data cache job failed', {
      error,
    });
    expect(logger.info).not.toHaveBeenCalled();
  });
});
