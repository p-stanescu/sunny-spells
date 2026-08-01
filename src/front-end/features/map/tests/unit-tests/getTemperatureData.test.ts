import { afterEach, describe, expect, it, vi } from 'vitest';

import { getTemperatureData } from '../../temperature-points/getTemperatureData.ts';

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
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns validated temperature data from the weather cache', async () => {
    const response = new Response(JSON.stringify(validResponseBody), {
      status: 200,
    });

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(response);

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
    expect(fetchMock).toHaveBeenCalledWith('/dev/weather-cache');
  });

  it('throws when the backend request is unsuccessful', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, {
        status: 503,
      }),
    );

    await expect(getTemperatureData()).rejects.toEqual(
      new Error('Temperature data request failed with status 503'),
    );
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

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(invalidResponse), {
        status: 200,
      }),
    );

    await expect(getTemperatureData()).rejects.toEqual(
      new Error('Temperature data response was invalid'),
    );
  });

  it('propagates a rejected backend request', async () => {
    const networkError = new Error('Network connection failed');

    vi.spyOn(globalThis, 'fetch').mockRejectedValue(networkError);

    await expect(getTemperatureData()).rejects.toBe(networkError);
  });
});
