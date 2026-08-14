import { beforeEach, describe, expect, it, vi } from 'vitest';

import { createWeatherDataCache } from '../../application/weather-data-cache/createWeatherDataCache.ts';
import type { GeoLocationWeatherData } from '../../application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { putJsonToLocalFile } from '../localDevServer/localDevCacheStorage/putJsonToLocalFile.ts';
import { localServer } from '../localDevServer/localServer.ts';

const fsMocks = vi.hoisted(() => ({
  access: vi.fn(),
  readFile: vi.fn(),
  mkdir: vi.fn(),
  writeFile: vi.fn(),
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

const firstGeneratedWeatherData: GeoLocationWeatherData = {
  generatedAt: '2026-06-21T11:25:21.636Z',
  nationalParks: {},
};

const secondGeneratedWeatherData: GeoLocationWeatherData = {
  generatedAt: '2026-06-21T11:26:21.636Z',
  nationalParks: {},
};

describe('GET /dev/weather-cache', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns the cached weather data when the local file exists', async () => {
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

    const response = await localServer.request('/dev/weather-cache');

    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(await response.json()).toStrictEqual({
      cacheHit: true,
      data: cachedWeatherData,
    });
    expect(fsMocks.readFile).toHaveBeenCalledWith(
      'src/back-end/api-server/localDevServer/localWeatherDataCache/weatherDataCache.json',
      'utf-8',
    );
    expect(createWeatherDataCache).not.toHaveBeenCalled();
  });

  it('generates, writes, and returns weather data when the local file is missing', async () => {
    vi.mocked(fsMocks.access).mockRejectedValue(new Error('File is missing'));
    vi.mocked(createWeatherDataCache).mockResolvedValue({
      ok: true,
      value: firstGeneratedWeatherData,
    });

    const response = await localServer.request('/dev/weather-cache');

    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(await response.json()).toStrictEqual({
      cacheHit: false,
      data: firstGeneratedWeatherData,
    });
    expect(createWeatherDataCache).toHaveBeenCalledOnce();
    expect(createWeatherDataCache).toHaveBeenCalledWith({
      putToStorage: putJsonToLocalFile,
      bucket: null,
      key: 'weatherDataCache.json',
    });
    expect(fsMocks.readFile).not.toHaveBeenCalled();
  });

  it('regenerates weather data when the cached file has no boundary data', async () => {
    vi.mocked(fsMocks.access).mockResolvedValue(undefined);
    vi.mocked(fsMocks.readFile).mockResolvedValue(
      JSON.stringify(firstGeneratedWeatherData),
    );
    vi.mocked(createWeatherDataCache).mockResolvedValue({
      ok: true,
      value: secondGeneratedWeatherData,
    });

    const response = await localServer.request('/dev/weather-cache');

    expect(response.status).toBe(200);
    expect(await response.json()).toStrictEqual({
      cacheHit: false,
      data: secondGeneratedWeatherData,
    });
    expect(createWeatherDataCache).toHaveBeenCalledOnce();
  });

  it('returns a 500 response when generating the local weather file fails', async () => {
    vi.mocked(fsMocks.access).mockRejectedValue(new Error('File is missing'));
    vi.mocked(createWeatherDataCache).mockResolvedValue({
      ok: false,
      error: new Error('Failed to generate weather data'),
    });

    const response = await localServer.request('/dev/weather-cache');

    expect(response.status).toBe(500);
    expect(await response.json()).toStrictEqual({
      ok: false,
      error: 'Local weather data cache could not be created',
    });
    expect(createWeatherDataCache).toHaveBeenCalledOnce();
  });
});

describe('local development server routes', () => {
  it('should only mount the local development router', async () => {
    const response = await localServer.request('/health');

    expect(response.status).toBe(404);
  });
});
