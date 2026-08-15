import axios from 'axios';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getWeatherDataCache } from '../getWeatherDataCache.ts';
import { temperatureData, weatherData } from './weatherDataCacheFixture.ts';

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
  },
}));

describe('getWeatherDataCache', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns one validated temperature snapshot without boundary data', async () => {
    vi.mocked(axios.get).mockResolvedValue({
      data: {
        cacheHit: true,
        data: weatherData,
      },
    });

    const result = await getWeatherDataCache();

    expect(result).toStrictEqual(temperatureData);
    expect(axios.get).toHaveBeenCalledOnce();
    expect(axios.get).toHaveBeenCalledWith('/dev/weather-cache');
  });

  it('rejects an invalid temperature', async () => {
    vi.mocked(axios.get).mockResolvedValue({
      data: {
        cacheHit: true,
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
      },
    });

    await expect(getWeatherDataCache()).rejects.toEqual(
      new Error('Weather data cache response was invalid'),
    );
  });

  it('ignores boundary data supplied by the backend', async () => {
    vi.mocked(axios.get).mockResolvedValue({
      data: {
        cacheHit: true,
        data: {
          ...weatherData,
          nationalParks: {
            northYorkMoors: {
              ...weatherData.nationalParks.northYorkMoors,
              boundary: {
                type: 'Polygon',
                coordinates: 'invalid coordinates',
              },
            },
          },
        },
      },
    });

    const result = await getWeatherDataCache();

    expect(result.nationalParks.northYorkMoors?.boundary).toBeUndefined();
  });

  it('rejects an invalid response envelope', async () => {
    vi.mocked(axios.get).mockResolvedValue({
      data: {
        cacheHit: 'yes',
        data: weatherData,
      },
    });

    await expect(getWeatherDataCache()).rejects.toEqual(
      new Error('Weather data cache response was invalid'),
    );
  });

  it('propagates a rejected backend request', async () => {
    const requestError = new Error('Request failed with status code 503');

    vi.mocked(axios.get).mockRejectedValue(requestError);

    await expect(getWeatherDataCache()).rejects.toBe(requestError);
  });
});
