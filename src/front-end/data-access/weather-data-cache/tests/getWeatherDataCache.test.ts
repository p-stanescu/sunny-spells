import axios from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { getWeatherDataCache } from '../getWeatherDataCache.ts';
import { weatherData } from './weatherDataCacheFixture.ts';

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
  },
}));

const SIGNED_ASSET_URL_RESPONSE = {
  data: { url: '/sunny-spells/weather-cache' },
};

describe('getWeatherDataCache', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('VITE_API_BASE_URL', '/sunny-spells');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('returns one validated weather-data snapshot', async () => {
    vi.mocked(axios.get)
      .mockResolvedValueOnce(SIGNED_ASSET_URL_RESPONSE)
      .mockResolvedValueOnce({ data: weatherData });

    const result = await getWeatherDataCache();

    expect(result).toStrictEqual(weatherData);
    expect(axios.get).toHaveBeenCalledTimes(2);
    expect(axios.get).toHaveBeenNthCalledWith(
      1,
      '/sunny-spells/signed-asset-url',
      { params: { asset: 'weather-data-cache' } },
    );
    expect(axios.get).toHaveBeenNthCalledWith(
      2,
      '/sunny-spells/weather-cache',
    );
  });

  it('rejects an invalid temperature', async () => {
    vi.mocked(axios.get)
      .mockResolvedValueOnce(SIGNED_ASSET_URL_RESPONSE)
      .mockResolvedValueOnce({
        data: {
          ...weatherData,
          nationalParks: {
            northYorkMoors: {
              ...weatherData.nationalParks.northYorkMoors,
              points: [
                {
                  ...weatherData.nationalParks.northYorkMoors.points[0],
                  weather: {
                    temperature: {
                      value: 'not-a-number',
                      unit: 'celsius',
                    },
                  },
                },
              ],
            },
          },
        },
      });

    await expect(getWeatherDataCache()).rejects.toEqual(
      new Error('Weather data cache response was invalid'),
    );
  });

  it('rejects a response missing required top-level fields', async () => {
    vi.mocked(axios.get)
      .mockResolvedValueOnce(SIGNED_ASSET_URL_RESPONSE)
      .mockResolvedValueOnce({
        data: {
          nationalParks: weatherData.nationalParks,
        },
      });

    await expect(getWeatherDataCache()).rejects.toEqual(
      new Error('Weather data cache response was invalid'),
    );
  });

  it('propagates a rejected signed asset URL request', async () => {
    const requestError = new Error('Request failed with status code 503');

    vi.mocked(axios.get).mockRejectedValueOnce(requestError);

    await expect(getWeatherDataCache()).rejects.toBe(requestError);
  });

  it('propagates a rejected weather-cache request', async () => {
    const requestError = new Error('Request failed with status code 503');

    vi.mocked(axios.get)
      .mockResolvedValueOnce(SIGNED_ASSET_URL_RESPONSE)
      .mockRejectedValueOnce(requestError);

    await expect(getWeatherDataCache()).rejects.toBe(requestError);
  });
});
