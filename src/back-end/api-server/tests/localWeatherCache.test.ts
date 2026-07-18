import { beforeEach, describe, expect, it, vi } from 'vitest';

import { createWeatherDataCache } from '../../application/weather-data-cache/createWeatherDataCache.ts';
import type { GeoLocationWeatherData } from '../../application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { server } from '../server.ts';

const fsMocks = vi.hoisted(() => ({
  access: vi.fn(),
  readFile: vi.fn(),
  writeFile: vi.fn(),
  mkdir: vi.fn(),
}));

vi.mock('node:fs/promises', () => ({
  default: fsMocks,
  ...fsMocks,
}));

vi.mock(
  '../../application/weather-data-cache/createWeatherDataCache.ts',
  () => ({
    createWeatherDataCache: vi.fn(),
  }),
);

const LOCAL_WEATHER_DATA_CACHE_FILE_PATH =
  'src/back-end/api-server/localWeatherDataCache/weatherDataCache.json';

describe('GET /dev/weather-cache', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return cached weather data when the local weather cache file exists', async () => {
    const cachedWeatherData: GeoLocationWeatherData = {
      generatedAt: '2026-06-21T11:25:21.636Z',
      nationalParks: {
        northYorkMoors: {
          id: 'north-york-moors',
          name: 'North York Moors',
          designation: 'national-park',
          boundary: {
            type: 'Polygon',
            coordinates: [
              [
                [-1.1, 54.2],
                [-0.7, 54.2],
                [-0.7, 54.5],
                [-1.1, 54.5],
                [-1.1, 54.2],
              ],
            ],
          },
          points: [],
        },
      },
    };

    vi.mocked(fsMocks.access).mockResolvedValue(undefined);
    vi.mocked(fsMocks.readFile).mockResolvedValue(
      JSON.stringify(cachedWeatherData),
    );

    const response = await server.request('/dev/weather-cache');

    expect(response.status).toBe(200);

    expect(await response.json()).toStrictEqual({
      cacheHit: true,
      data: cachedWeatherData,
    });

    expect(fsMocks.access).toHaveBeenCalledWith(
      LOCAL_WEATHER_DATA_CACHE_FILE_PATH,
    );

    expect(fsMocks.readFile).toHaveBeenCalledWith(
      LOCAL_WEATHER_DATA_CACHE_FILE_PATH,
      'utf-8',
    );

    expect(createWeatherDataCache).not.toHaveBeenCalled();
  });

  it('should regenerate cached weather data when the local weather cache has no national park boundaries', async () => {
    const staleCachedWeatherData: GeoLocationWeatherData = {
      generatedAt: '2026-06-21T11:25:21.636Z',
      nationalParks: {
        northYorkMoors: {
          id: 'north-york-moors',
          name: 'North York Moors',
          designation: 'national-park',
          points: [],
        },
      },
    };

    const regeneratedWeatherData: GeoLocationWeatherData = {
      generatedAt: '2026-06-21T12:25:21.636Z',
      nationalParks: {
        northYorkMoors: {
          id: 'north-york-moors',
          name: 'North York Moors',
          designation: 'national-park',
          boundary: {
            type: 'Polygon',
            coordinates: [
              [
                [-1.1, 54.2],
                [-0.7, 54.2],
                [-0.7, 54.5],
                [-1.1, 54.5],
                [-1.1, 54.2],
              ],
            ],
          },
          points: [],
        },
      },
    };

    vi.mocked(fsMocks.access).mockResolvedValue(undefined);
    vi.mocked(fsMocks.readFile).mockResolvedValue(
      JSON.stringify(staleCachedWeatherData),
    );
    vi.mocked(createWeatherDataCache).mockResolvedValue({
      ok: true,
      value: regeneratedWeatherData,
    });

    const response = await server.request('/dev/weather-cache');

    expect(response.status).toBe(200);

    expect(await response.json()).toStrictEqual({
      cacheHit: false,
      data: regeneratedWeatherData,
    });

    expect(createWeatherDataCache).toHaveBeenCalledTimes(1);
  });

  it('should create and return weather data when the local weather cache file does not exist', async () => {
    const generatedWeatherData: GeoLocationWeatherData = {
      generatedAt: '2026-06-21T11:25:21.636Z',
      nationalParks: {
        northYorkMoors: {
          id: 'north-york-moors',
          name: 'North York Moors',
          designation: 'national-park',
          points: [],
        },
      },
    };

    vi.mocked(fsMocks.access).mockRejectedValue(
      new Error('File does not exist'),
    );

    vi.mocked(createWeatherDataCache).mockResolvedValue({
      ok: true,
      value: generatedWeatherData,
    });

    const response = await server.request('/dev/weather-cache');

    expect(response.status).toBe(200);

    expect(await response.json()).toStrictEqual({
      cacheHit: false,
      data: generatedWeatherData,
    });

    expect(fsMocks.readFile).not.toHaveBeenCalled();

    expect(createWeatherDataCache).toHaveBeenCalledTimes(1);

    expect(createWeatherDataCache).toHaveBeenCalledWith({
      putToStorage: expect.any(Function),
      bucket: null,
      key: 'weatherDataCache.json',
    });
  });

  it('should return a 500 response when creating the local weather cache fails', async () => {
    vi.mocked(fsMocks.access).mockRejectedValue(
      new Error('File does not exist'),
    );

    vi.mocked(createWeatherDataCache).mockResolvedValue({
      ok: false,
      error: new Error('Failed to create weather cache'),
    });

    const response = await server.request('/dev/weather-cache');

    expect(response.status).toBe(500);

    expect(await response.json()).toStrictEqual({
      ok: false,
      error: 'Local weather data cache could not be created',
    });

    expect(fsMocks.readFile).not.toHaveBeenCalled();

    expect(createWeatherDataCache).toHaveBeenCalledTimes(1);
  });
});
