import { access, readFile, rm } from 'node:fs/promises';

import {
  afterAll,
  afterEach,
  assert,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { logger } from '../../../../logger-utils/createLogger.ts';
import { createWeatherDataCache } from '../../../application/weather-data-cache/createWeatherDataCache.ts';
import { getCurrentTemperaturesForCoordinates } from '../../../openMeteo/temperature/getCurrentTemperaturesForCoordinates.ts';
import { putJsonToLocalFile } from '../putJsonToLocalFile.ts';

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

const LOCAL_WEATHER_DATA_CACHE_DIRECTORY =
  'src/back-end/api-server/localWeatherDataCache';

const LOCAL_WEATHER_DATA_CACHE_FILE_PATH = `${LOCAL_WEATHER_DATA_CACHE_DIRECTORY}/weatherDataCache.json`;

async function removeLocalWeatherDataCache(): Promise<void> {
  await rm(LOCAL_WEATHER_DATA_CACHE_DIRECTORY, {
    recursive: true,
    force: true,
  });
}

describe('putJsonToLocalFile integration test cases', () => {
  beforeEach(async () => {
    vi.clearAllMocks();

    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-06-14T12:00:00.000Z'));

    await removeLocalWeatherDataCache();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  afterAll(async () => {
    await removeLocalWeatherDataCache();
  });

  describe('success test case', () => {
    it('should create the weather data cache and write it to the local weather data cache file', async () => {
      vi.mocked(getCurrentTemperaturesForCoordinates).mockResolvedValue({
        ok: true,
        value: [14.1, 15, 16.2, 14.9, 15.1, 15.1, 14.8, 15.9],
      });

      const weatherDataCache = await createWeatherDataCache({
        putToStorage: putJsonToLocalFile,
        bucket: null,
        key: 'weatherDataCache.json',
      });

      assert(weatherDataCache.ok === true);

      const fileContents = await readFile(
        LOCAL_WEATHER_DATA_CACHE_FILE_PATH,
        'utf-8',
      );

      const parsedFileContents = JSON.parse(fileContents);

      expect(parsedFileContents).toEqual(weatherDataCache.value);

      expect(parsedFileContents.generatedAt).toBe('2026-06-14T12:00:00.000Z');

      expect(
        parsedFileContents.nationalParks.northYorkMoors.points,
      ).toHaveLength(8);

      expect(parsedFileContents).toStrictEqual(weatherDataCache.value);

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
              value: 14.1,
              unit: 'celsius',
            },
          },
        },
      );

      expect(logger.info).toHaveBeenCalledWith(
        'Successfully put JSON object to local file storage',
        {
          filePath: LOCAL_WEATHER_DATA_CACHE_FILE_PATH,
        },
      );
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
        putToStorage: putJsonToLocalFile,
        bucket: null,
        key: 'weatherDataCache.json',
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      await expect(
        access(LOCAL_WEATHER_DATA_CACHE_FILE_PATH),
      ).rejects.toThrow();

      expect(logger.error).toHaveBeenCalledWith(
        'Failed to get current temperatures for coordinates',
        {
          coordinateCount: 8,
          error,
        },
      );
    });
  });
});
