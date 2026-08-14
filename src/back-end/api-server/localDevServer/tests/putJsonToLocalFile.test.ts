import { access, mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterAll, assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../logger-utils/createLogger.ts';
import { geoLocationData } from '../../../application/geo-location-data/geoLocationData.ts';
import { createWeatherDataCache } from '../../../application/weather-data-cache/createWeatherDataCache.ts';
import { extractCoordinates } from '../../../application/weather-data-cache/extractCoordinates.ts';
import { extractGeoLocationPoints } from '../../../application/weather-data-cache/extractGeoLocationPoints.ts';
import { getCurrentTemperaturesForCoordinates } from '../../../openMeteo/temperature/getCurrentTemperaturesForCoordinates.ts';
import { putJsonToLocalFile } from '../localDevCacheStorage/putJsonToLocalFile.ts';

vi.mock('../../../../logger-utils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
  },
}));

vi.mock(
  '../../../openMeteo/temperature/getCurrentTemperaturesForCoordinates.ts',
  () => ({
    getCurrentTemperaturesForCoordinates: vi.fn(),
  }),
);

let testWeatherDataCacheDirectory = '';

let testWeatherDataCacheFilePath = '';

const weatherCoordinates = extractCoordinates(
  extractGeoLocationPoints(geoLocationData),
);

const currentTemperatureValues = weatherCoordinates.map(
  (_coordinate, index) => 14.1 + index / 10,
);

const fylingdalesTemperatureValue =
  currentTemperatureValues[
    weatherCoordinates.findIndex(
      (coordinate) =>
        coordinate.lat === 54.35857 && coordinate.lon === -0.66999,
    )
  ];

async function removeLocalWeatherDataCache(): Promise<void> {
  await rm(testWeatherDataCacheDirectory, {
    recursive: true,
    force: true,
  });
}

/**
 * Writes test weather data to the isolated temporary test directory.
 *
 * @param args - Validated JSON storage arguments passed by the cache creator.
 * @returns The result from the local-file storage adapter.
 */
function putJsonToTestFile(
  args: Parameters<typeof putJsonToLocalFile>[0],
): ReturnType<typeof putJsonToLocalFile> {
  return putJsonToLocalFile(args, {
    cacheDirectory: testWeatherDataCacheDirectory,
    cacheFilePath: testWeatherDataCacheFilePath,
  });
}

describe('putJsonToLocalFile integration test cases', () => {
  beforeAll(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-06-14T12:00:00.000Z'));
  });

  beforeAll(async () => {
    testWeatherDataCacheDirectory = await mkdtemp(
      join(tmpdir(), 'sunny-spells-weather-cache-test-'),
    );

    testWeatherDataCacheFilePath = join(
      testWeatherDataCacheDirectory,
      'weatherDataCache.json',
    );
  });

  beforeEach(async () => {
    vi.clearAllMocks();

    await removeLocalWeatherDataCache();
  });

  afterAll(async () => {
    vi.useRealTimers();

    await removeLocalWeatherDataCache();
  });

  describe('success test case', () => {
    it('should create the weather data cache and write it to the local weather data cache file', async () => {
      vi.mocked(getCurrentTemperaturesForCoordinates).mockResolvedValue({
        ok: true,
        value: currentTemperatureValues,
      });

      const weatherDataCache = await createWeatherDataCache({
        putToStorage: putJsonToTestFile,
        bucket: null,
        key: 'weatherDataCache.json',
      });

      assert(weatherDataCache.ok === true);

      const fileContents = await readFile(
        testWeatherDataCacheFilePath,
        'utf-8',
      );

      const parsedFileContents = JSON.parse(fileContents);

      expect(parsedFileContents).toEqual(weatherDataCache.value);

      expect(parsedFileContents.generatedAt).toBe('2026-06-14T12:00:00.000Z');

      expect(
        parsedFileContents.nationalParks.northYorkMoors.points,
      ).toHaveLength(8);

      expect(parsedFileContents).toStrictEqual(weatherDataCache.value);

      const nationalParkList = Object.values(
        weatherDataCache.value.nationalParks,
      );

      const nationalParksWithBoundaries = nationalParkList.filter(
        (nationalPark) => nationalPark.boundary !== undefined,
      );

      expect(nationalParksWithBoundaries).toHaveLength(15);

      expect(parsedFileContents.nationalParks.northYorkMoors.points[0]).toEqual(
        {
          id: 'fylingdales',
          name: 'Fylingdales',
          coordinate: {
            lat: 54.35857,
            lon: -0.66999,
          },
          type: 'metoffice-auto-weather-station',
          zone: 'north-east',
          populationRank: 0,
          weather: {
            temperature: {
              value: fylingdalesTemperatureValue,
              unit: 'celsius',
            },
          },
        },
      );

      expect(logger.info).toHaveBeenCalledWith(
        'Successfully put JSON object to local file storage',
        {
          filePath: testWeatherDataCacheFilePath,
        },
      );
    });

    it('should overwrite the existing file with newly generated weather data', async () => {
      const firstTemperatureValues = currentTemperatureValues;

      const secondTemperatureValues = currentTemperatureValues.map(
        (temperature) => temperature + 1,
      );

      const fylingdalesCoordinateIndex = weatherCoordinates.findIndex(
        (coordinate) =>
          coordinate.lat === 54.35857 && coordinate.lon === -0.66999,
      );

      const secondFylingdalesTemperatureValue =
        secondTemperatureValues[fylingdalesCoordinateIndex];

      vi.mocked(getCurrentTemperaturesForCoordinates)
        .mockResolvedValueOnce({
          ok: true,
          value: firstTemperatureValues,
        })
        .mockResolvedValueOnce({
          ok: true,
          value: secondTemperatureValues,
        });

      vi.setSystemTime(new Date('2026-06-14T12:00:00.000Z'));

      const firstResult = await createWeatherDataCache({
        putToStorage: putJsonToTestFile,
        bucket: null,
        key: 'weatherDataCache.json',
      });

      assert(firstResult.ok === true);

      vi.setSystemTime(new Date('2026-06-14T12:01:00.000Z'));

      const secondResult = await createWeatherDataCache({
        putToStorage: putJsonToTestFile,
        bucket: null,
        key: 'weatherDataCache.json',
      });

      assert(secondResult.ok === true);

      const fileContents = await readFile(
        testWeatherDataCacheFilePath,
        'utf-8',
      );

      const parsedFileContents = JSON.parse(fileContents);

      expect(parsedFileContents).toStrictEqual(secondResult.value);
      expect(parsedFileContents).not.toStrictEqual(firstResult.value);
      expect(parsedFileContents.generatedAt).toBe('2026-06-14T12:01:00.000Z');
      expect(
        parsedFileContents.nationalParks.northYorkMoors.points[0].weather
          .temperature.value,
      ).toBe(secondFylingdalesTemperatureValue);
    });
  });

  describe('failure test cases', () => {
    it('should not write the local weather data cache file when creating weather data fails', async () => {
      const error = new Error('Open Meteo failed');

      vi.mocked(getCurrentTemperaturesForCoordinates).mockResolvedValue({
        ok: false,
        error,
      });

      const result = await createWeatherDataCache({
        putToStorage: putJsonToTestFile,
        bucket: null,
        key: 'weatherDataCache.json',
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      await expect(access(testWeatherDataCacheFilePath)).rejects.toThrow();

      expect(logger.error).toHaveBeenCalledWith(
        'Failed to get current temperatures for coordinates',
        {
          coordinateCount: weatherCoordinates.length,
          error,
        },
      );
    });
  });
});
