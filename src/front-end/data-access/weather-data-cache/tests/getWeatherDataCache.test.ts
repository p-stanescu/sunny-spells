import axios from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { failure, success } from '../../../../result-utils/result.ts';
import { getWeatherDataCache } from '../getWeatherDataCache.ts';
import { weatherData } from './weatherDataCacheFixture.ts';

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
  },
}));

const R2_SIGNED_URL_RESPONSE = {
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
      .mockResolvedValueOnce(R2_SIGNED_URL_RESPONSE)
      .mockResolvedValueOnce({ data: weatherData });

    const result = await getWeatherDataCache();

    expect(result).toStrictEqual(success(weatherData));
    expect(axios.get).toHaveBeenCalledTimes(2);
    expect(axios.get).toHaveBeenNthCalledWith(
      1,
      '/sunny-spells/r2-signed-url',
      { params: { asset: 'weather-data-cache' } },
    );
    expect(axios.get).toHaveBeenNthCalledWith(2, '/sunny-spells/weather-cache');
  });

  it('rejects an invalid temperature', async () => {
    vi.mocked(axios.get)
      .mockResolvedValueOnce(R2_SIGNED_URL_RESPONSE)
      .mockResolvedValueOnce({
        data: {
          ...weatherData,
          nationalParks: {
            ...weatherData.nationalParks,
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

    const result = await getWeatherDataCache();

    expect(result).toStrictEqual(
      failure(new Error('Weather data cache response was invalid')),
    );
  });

  it('rejects a response missing required top-level fields', async () => {
    vi.mocked(axios.get)
      .mockResolvedValueOnce(R2_SIGNED_URL_RESPONSE)
      .mockResolvedValueOnce({
        data: {
          nationalParks: weatherData.nationalParks,
        },
      });

    const result = await getWeatherDataCache();

    expect(result).toStrictEqual(
      failure(new Error('Weather data cache response was invalid')),
    );
  });

  it('rejects a response missing an authored national park', async () => {
    const incompleteNationalParks: Partial<typeof weatherData.nationalParks> = {
      ...weatherData.nationalParks,
    };

    delete incompleteNationalParks.northYorkMoors;

    vi.mocked(axios.get)
      .mockResolvedValueOnce(R2_SIGNED_URL_RESPONSE)
      .mockResolvedValueOnce({
        data: {
          ...weatherData,
          nationalParks: incompleteNationalParks,
        },
      });

    const result = await getWeatherDataCache();

    expect(result).toStrictEqual(
      failure(new Error('Weather data cache response was invalid')),
    );
  });

  it('returns a failure when the R2 signed URL request rejects', async () => {
    const requestError = new Error('Request failed with status code 503');

    vi.mocked(axios.get).mockRejectedValueOnce(requestError);

    const result = await getWeatherDataCache();

    expect(result).toStrictEqual(failure(requestError));
  });

  it('returns a failure when the weather-cache request rejects', async () => {
    const requestError = new Error('Request failed with status code 503');

    vi.mocked(axios.get)
      .mockResolvedValueOnce(R2_SIGNED_URL_RESPONSE)
      .mockRejectedValueOnce(requestError);

    const result = await getWeatherDataCache();

    expect(result).toStrictEqual(failure(requestError));
  });
});
