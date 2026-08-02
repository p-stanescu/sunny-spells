import axios from 'axios';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getTemperatureData } from '../../temperature-points/getTemperatureData.ts';

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
  },
}));

const validResponseBody = {
  cacheHit: true,
  data: {
    generatedAt: '2026-08-01T12:00:00.000Z',
    nationalParks: {
      northYorkMoors: {
        id: 'north-york-moors',
        name: 'North York Moors',
        points: [
          {
            id: 'fylingdales',
            name: 'Fylingdales',
            coordinate: {
              lat: 54.35857,
              lon: -0.66999,
            },
            populationRank: 0,
            weather: {
              temperature: {
                value: 14.6,
                unit: 'celsius',
              },
            },
          },
        ],
      },
    },
  },
};

describe('getTemperatureData', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns validated temperature data from the weather cache', async () => {
    vi.mocked(axios.get).mockResolvedValue({
      data: validResponseBody,
    });

    const result = await getTemperatureData();

    expect(result).toEqual({
      generatedAt: '2026-08-01T12:00:00.000Z',
      nationalParks: {
        northYorkMoors: {
          name: 'North York Moors',
          points: validResponseBody.data.nationalParks.northYorkMoors.points,
        },
      },
    });
    expect(axios.get).toHaveBeenCalledWith('/dev/weather-cache');
  });

  it('throws when the backend request is unsuccessful', async () => {
    const requestError = new Error('Request failed with status code 503');

    vi.mocked(axios.get).mockRejectedValue(requestError);

    await expect(getTemperatureData()).rejects.toBe(requestError);
  });

  it('throws when temperature data is invalid', async () => {
    const invalidResponse = {
      data: {
        generatedAt: '2026-08-01T12:00:00.000Z',
        nationalParks: {
          northYorkMoors: {
            name: 'North York Moors',
            points: [
              {
                id: 'fylingdales',
                name: 'Fylingdales',
                coordinate: {
                  lat: 'not-a-number',
                  lon: -0.66999,
                },
                populationRank: 0,
                weather: {
                  temperature: {
                    value: 14.6,
                    unit: 'celsius',
                  },
                },
              },
            ],
          },
        },
      },
    };

    vi.mocked(axios.get).mockResolvedValue({
      data: invalidResponse,
    });

    await expect(getTemperatureData()).rejects.toEqual(
      new Error('Temperature data response was invalid'),
    );
  });

  it('propagates a rejected backend request', async () => {
    const networkError = new Error('Network connection failed');

    vi.mocked(axios.get).mockRejectedValue(networkError);

    await expect(getTemperatureData()).rejects.toBe(networkError);
  });
});
