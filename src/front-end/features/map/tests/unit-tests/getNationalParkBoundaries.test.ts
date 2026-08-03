import axios from 'axios';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getNationalParkBoundaries } from '../../national-park-boundary/getNationalParkBoundaries.ts';

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
  },
}));

const northYorkMoors = {
  id: 'north-york-moors',
  name: 'North York Moors',
  boundary: {
    type: 'MultiPolygon',
    coordinates: [
      [
        [
          [-0.9, 54.5],
          [-0.4, 54.4],
          [-0.5, 54],
          [-0.9, 54.5],
        ],
      ],
    ],
  },
};

const lakeDistrict = {
  id: 'lake-district',
  name: 'Lake District',
  boundary: {
    type: 'Polygon',
    coordinates: [
      [
        [-3.5, 54.7],
        [-2.7, 54.7],
        [-2.7, 54.2],
        [-3.5, 54.7],
      ],
    ],
  },
};

/**
 * Creates a weather-cache response containing the supplied parks.
 *
 * @param nationalParks - The national parks returned by the test response.
 * @returns A successful JSON response matching the backend envelope.
 */
function createWeatherCacheResponse(nationalParks: Record<string, unknown>): {
  data: unknown;
} {
  return {
    data: {
      cacheHit: true,
      data: {
        generatedAt: '2026-07-27T12:00:00.000Z',
        nationalParks,
      },
    },
  };
}

describe('getNationalParkBoundaries', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns the validated national parks from the backend', async () => {
    const parkWithoutBoundary = {
      id: 'park-without-boundary',
      name: 'Park without boundary',
    };

    vi.mocked(axios.get).mockResolvedValue(
      createWeatherCacheResponse({
        lakeDistrict,
        northYorkMoors,
        parkWithoutBoundary,
      }),
    );

    const result = await getNationalParkBoundaries();

    expect(result).toEqual({
      lakeDistrict,
      northYorkMoors,
      parkWithoutBoundary,
    });
    expect(axios.get).toHaveBeenCalledOnce();
    expect(axios.get).toHaveBeenCalledWith('/dev/weather-cache');
  });

  it('returns parks that do not have boundaries', async () => {
    const parkWithoutBoundary = {
      id: 'park-without-boundary',
      name: 'Park without boundary',
    };

    vi.mocked(axios.get).mockResolvedValue(
      createWeatherCacheResponse({
        parkWithoutBoundary,
      }),
    );

    const result = await getNationalParkBoundaries();

    expect(result).toEqual({
      parkWithoutBoundary,
    });
  });

  it('throws when the backend request is unsuccessful', async () => {
    const requestError = new Error('Request failed with status code 500');

    vi.mocked(axios.get).mockRejectedValue(requestError);

    const request = getNationalParkBoundaries();

    await expect(request).rejects.toBe(requestError);
  });

  it('throws when the backend response is invalid', async () => {
    vi.mocked(axios.get).mockResolvedValue(
      createWeatherCacheResponse({
        northYorkMoors: {
          id: 'north-york-moors',
          name: 'North York Moors',
          boundary: {
            type: 'Polygon',
            coordinates: 'invalid coordinates',
          },
        },
      }),
    );

    const request = getNationalParkBoundaries();

    await expect(request).rejects.toEqual(
      new Error('National park boundary response was invalid'),
    );
  });

  it('throws when the response generation timestamp is invalid', async () => {
    vi.mocked(axios.get).mockResolvedValue({
      data: {
        cacheHit: true,
        data: {
          generatedAt: 42,
          nationalParks: {
            northYorkMoors,
          },
        },
      },
    });

    const request = getNationalParkBoundaries();

    await expect(request).rejects.toEqual(
      new Error('National park boundary response was invalid'),
    );
  });

  it('propagates a rejected backend request', async () => {
    const networkError = new Error('Network connection failed');

    vi.mocked(axios.get).mockRejectedValue(networkError);

    const request = getNationalParkBoundaries();

    await expect(request).rejects.toBe(networkError);
  });
});
