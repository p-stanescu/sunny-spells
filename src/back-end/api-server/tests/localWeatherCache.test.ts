import { beforeEach, describe, expect, it, vi } from 'vitest';

import { createWeatherDataCache } from '../../application/weather-data-cache/createWeatherDataCache.ts';
import type { GeoLocationWeatherData } from '../../application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { putJsonToLocalFile } from '../../object-storage/localDevCacheStorage/putJsonToLocalFile.ts';
import { server } from '../server.ts';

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
    vi.mocked(fsMocks.access).mockRejectedValue(
      new Error('Existing files must not be read'),
    );
  });

  it('generates, writes, and returns fresh weather data without reading a local file', async () => {
    vi.mocked(createWeatherDataCache).mockResolvedValue({
      ok: true,
      value: firstGeneratedWeatherData,
    });

    const response = await server.request('/dev/weather-cache');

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
    expect(fsMocks.access).not.toHaveBeenCalled();
    expect(fsMocks.readFile).not.toHaveBeenCalled();
  });

  it('generates and writes new weather data for every consecutive request', async () => {
    vi.mocked(createWeatherDataCache)
      .mockResolvedValueOnce({
        ok: true,
        value: firstGeneratedWeatherData,
      })
      .mockResolvedValueOnce({
        ok: true,
        value: secondGeneratedWeatherData,
      });

    const firstResponse = await server.request('/dev/weather-cache');

    const secondResponse = await server.request('/dev/weather-cache');

    expect(await firstResponse.json()).toStrictEqual({
      cacheHit: false,
      data: firstGeneratedWeatherData,
    });
    expect(await secondResponse.json()).toStrictEqual({
      cacheHit: false,
      data: secondGeneratedWeatherData,
    });
    expect(createWeatherDataCache).toHaveBeenCalledTimes(2);
  });

  it('returns a 500 response when generating the local weather file fails', async () => {
    vi.mocked(createWeatherDataCache).mockResolvedValue({
      ok: false,
      error: new Error('Failed to generate weather data'),
    });

    const response = await server.request('/dev/weather-cache');

    expect(response.status).toBe(500);
    expect(await response.json()).toStrictEqual({
      ok: false,
      error: 'Local weather data cache could not be created',
    });
    expect(createWeatherDataCache).toHaveBeenCalledOnce();
  });
});
