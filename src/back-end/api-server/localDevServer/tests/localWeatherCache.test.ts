import fileSystem from 'node:fs/promises';

import { beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../logger-utils/createLogger.ts';
import { getTemperaturesForCoordinates } from '../../../adapters/openMeteo/temperature/getTemperaturesForCoordinates.ts';
import { createWeatherDataCache } from '../../../application/weather-data-cache/createWeatherDataCache.ts';
import type { GeoLocationWeatherData } from '../../../application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { putJsonToLocalFile } from '../localDevCacheStorage/putJsonToLocalFile.ts';
import { localServer } from '../localServer.ts';

vi.mock('node:fs/promises', () => {
  const access = vi.fn();

  const readFile = vi.fn();

  return {
    default: { access, readFile },
  };
});

vi.mock('../localDevCacheStorage/putJsonToLocalFile.ts', () => ({
  putJsonToLocalFile: vi.fn(),
}));

vi.mock('../../../../logger-utils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
  },
}));

vi.mock(
  '../../../application/weather-data-cache/createWeatherDataCache.ts',
  () => ({
    createWeatherDataCache: vi.fn(),
  }),
);

const firstGeneratedWeatherData: GeoLocationWeatherData = {
  generatedAt: '2026-06-21T11:25:21.636Z',
  nationalParks: {},
};

function createFileSystemError(code: string): NodeJS.ErrnoException {
  return Object.assign(new Error(`File system error: ${code}`), { code });
}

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
          points: [],
        },
      },
    };

    vi.mocked(fileSystem.access).mockResolvedValue(undefined);
    vi.mocked(fileSystem.readFile).mockResolvedValue(
      JSON.stringify(cachedWeatherData),
    );

    const response = await localServer.request('/dev/weather-cache');

    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(await response.json()).toStrictEqual(cachedWeatherData);
    expect(fileSystem.readFile).toHaveBeenCalledWith(
      'src/back-end/api-server/localDevServer/localWeatherDataCache/weatherDataCache.json',
      'utf-8',
    );
    expect(createWeatherDataCache).not.toHaveBeenCalled();
  });

  it('generates, writes, and returns weather data when the local file is missing', async () => {
    vi.mocked(fileSystem.access).mockRejectedValue(
      createFileSystemError('ENOENT'),
    );
    vi.mocked(createWeatherDataCache).mockResolvedValue({
      ok: true,
      value: firstGeneratedWeatherData,
    });

    const response = await localServer.request('/dev/weather-cache');

    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(await response.json()).toStrictEqual(firstGeneratedWeatherData);
    expect(createWeatherDataCache).toHaveBeenCalledOnce();
    expect(createWeatherDataCache).toHaveBeenCalledWith({
      getTemperaturesForCoordinates,
      putToStorage: putJsonToLocalFile,
    });
    expect(fileSystem.readFile).not.toHaveBeenCalled();
  });

  it('returns a 500 response when generating the local weather file fails', async () => {
    vi.mocked(fileSystem.access).mockRejectedValue(
      createFileSystemError('ENOENT'),
    );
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

  it('returns a 500 response when checking the cache file fails unexpectedly', async () => {
    const error = createFileSystemError('EACCES');

    vi.mocked(fileSystem.access).mockRejectedValue(error);

    const response = await localServer.request('/dev/weather-cache');

    expect(response.status).toBe(500);
    expect(await response.json()).toStrictEqual({
      ok: false,
      error: 'Internal server error',
    });
    expect(createWeatherDataCache).not.toHaveBeenCalled();
    expect(logger.error).toHaveBeenCalledWith(
      'Unexpected local API server error',
      { error },
    );
  });
});

describe('GET /dev/signed-asset-url', () => {
  it('returns the local weather-cache URL', async () => {
    const response = await localServer.request('/dev/signed-asset-url');

    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(await response.json()).toStrictEqual({
      url: '/sunny-spells/weather-cache',
    });
  });
});

describe('local development server routes', () => {
  it('should only mount the local development router', async () => {
    const response = await localServer.request('/health');

    expect(response.status).toBe(404);
  });
});
