import { access, readFile, rm } from 'node:fs/promises';

import { afterAll, assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../../logger-utils/createLogger.ts';
import type { GeoLocationWeatherData } from '../../../../application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { putJsonToLocalFile } from '../putJsonToLocalFile.ts';

vi.mock('../../../../../logger-utils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
  },
}));

const testWeatherDataCacheDirectory =
  'src/back-end/adapters/object-storage/local-file/tests/testWeatherDataCache';

const testWeatherDataCacheFilePath =
  'src/back-end/adapters/object-storage/local-file/tests/testWeatherDataCache/weatherDataCache.json';

const testLocalCachePaths = {
  cacheDirectory: testWeatherDataCacheDirectory,
  cacheFilePath: testWeatherDataCacheFilePath,
};

const weatherData: GeoLocationWeatherData = {
  generatedAt: '2026-06-14T12:00:00.000Z',
  nationalParks: {},
};

async function removeTestWeatherDataCache(): Promise<void> {
  await rm(testWeatherDataCacheDirectory, { recursive: true, force: true });
}

describe('putJsonToLocalFile integration test cases', () => {
  beforeEach(async () => {
    vi.clearAllMocks();

    await removeTestWeatherDataCache();
  });

  afterAll(async () => {
    await removeTestWeatherDataCache();
  });

  describe('success test case', () => {
    it('should write JSON to the local weather data cache file', async () => {
      const result = await putJsonToLocalFile({
        objectData: weatherData,
        localCachePaths: testLocalCachePaths,
      });

      assert(result.ok === true);

      expect(result.value).toBeNull();

      const fileContents = await readFile(
        testWeatherDataCacheFilePath,
        'utf-8',
      );

      const parsedFileContents = JSON.parse(fileContents);

      expect(parsedFileContents).toStrictEqual(weatherData);

      expect(logger.info).toHaveBeenCalledWith(
        'Successfully put JSON object to local file storage',
        {
          filePath: testWeatherDataCacheFilePath,
        },
      );
    });

    it('should overwrite the existing local weather data cache file', async () => {
      const updatedWeatherData: GeoLocationWeatherData = {
        ...weatherData,
        generatedAt: '2026-06-14T12:01:00.000Z',
      };

      const firstResult = await putJsonToLocalFile({
        objectData: weatherData,
        localCachePaths: testLocalCachePaths,
      });

      assert(firstResult.ok === true);

      const secondResult = await putJsonToLocalFile({
        objectData: updatedWeatherData,
        localCachePaths: testLocalCachePaths,
      });

      assert(secondResult.ok === true);

      const fileContents = await readFile(
        testWeatherDataCacheFilePath,
        'utf-8',
      );

      const parsedFileContents = JSON.parse(fileContents);

      expect(parsedFileContents).toStrictEqual(updatedWeatherData);
      expect(parsedFileContents).not.toStrictEqual(weatherData);
    });
  });

  describe('failure test cases', () => {
    it('should return a failure when object data is missing', async () => {
      await putJsonToLocalFile({
        localCachePaths: testLocalCachePaths,
      } as Parameters<typeof putJsonToLocalFile>[0]);

      await expect(access(testWeatherDataCacheFilePath)).rejects.toThrow();

      expect(logger.error).toHaveBeenCalledWith(
        'Unexpected error in putJsonToLocalFile',
        { error: expect.any(Error) },
      );
    });
  });
});
