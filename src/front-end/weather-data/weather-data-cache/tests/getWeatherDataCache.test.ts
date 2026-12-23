import axios from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { getWeatherDataCache } from '../getWeatherDataCache.ts';
import { weatherData } from './weatherDataCacheFixture.ts';

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
  },
}));

const R2_SIGNED_URL_RESPONSE = {
  data: {
    url: '/sunny-spells/weather-cache',
    expiresAt: new Date(Date.now() + 60_000).toISOString(),
  },
};

describe('getWeatherDataCache', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('VITE_API_BASE_URL', '/sunny-spells');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe('success cases', () => {
    it('returns one validated weather-data snapshot', async () => {
      vi.mocked(axios.get)
        .mockResolvedValueOnce(R2_SIGNED_URL_RESPONSE)
        .mockResolvedValueOnce({ data: weatherData });

      const result = await getWeatherDataCache();

      expect(result).toStrictEqual(weatherData);
      expect(axios.get).toHaveBeenCalledTimes(2);
      expect(axios.get).toHaveBeenNthCalledWith(
        1,
        '/sunny-spells/r2-signed-url',
        { params: { asset: 'weather-data-cache' } },
      );
      expect(axios.get).toHaveBeenNthCalledWith(
        2,
        '/sunny-spells/weather-cache',
      );
    });
  });

  describe('failure cases', () => {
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

      await expect(getWeatherDataCache()).rejects.toThrow(
        'nationalParks.northYorkMoors.points.0.weather.temperature.value',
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

      await expect(getWeatherDataCache()).rejects.toThrow('generatedAt');
    });

    it('rejects a response missing an authored national park', async () => {
      const incompleteNationalParks: Partial<typeof weatherData.nationalParks> =
        {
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

      await expect(getWeatherDataCache()).rejects.toThrow(
        'nationalParks.northYorkMoors',
      );
    });

    it('rejects when the R2 signed URL request fails', async () => {
      const requestError = new Error('Request failed with status code 503');

      vi.mocked(axios.get).mockRejectedValueOnce(requestError);

      await expect(getWeatherDataCache()).rejects.toBe(requestError);
    });

    it('rejects when the weather-cache request fails', async () => {
      const requestError = new Error('Request failed with status code 503');

      vi.mocked(axios.get)
        .mockResolvedValueOnce(R2_SIGNED_URL_RESPONSE)
        .mockRejectedValueOnce(requestError);

      await expect(getWeatherDataCache()).rejects.toBe(requestError);
    });
  });
});
