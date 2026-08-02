import { afterEach, describe, expect, it, vi } from 'vitest';

import { getNationalParkBoundaries } from '../../national-park-boundary/getNationalParkBoundaries.ts';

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
function createWeatherCacheResponse(
  nationalParks: Record<string, unknown>,
): Response {
  const responseBody = {
    cacheHit: true,
    data: {
      generatedAt: '2026-07-27T12:00:00.000Z',
      nationalParks,
    },
  };

  return new Response(JSON.stringify(responseBody), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

describe('getNationalParkBoundaries', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns the validated national parks from the backend', async () => {
    const parkWithoutBoundary = {
      id: 'park-without-boundary',
      name: 'Park without boundary',
    };

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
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
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledWith('/dev/weather-cache');
  });

  it('returns parks that do not have boundaries', async () => {
    const parkWithoutBoundary = {
      id: 'park-without-boundary',
      name: 'Park without boundary',
    };

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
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
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, {
        status: 500,
      }),
    );

    const request = getNationalParkBoundaries();

    await expect(request).rejects.toEqual(
      new Error('National park boundary request failed with status 500'),
    );
  });

  it('throws when the backend response is invalid', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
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

  it('propagates a rejected backend request', async () => {
    const networkError = new Error('Network connection failed');

    vi.spyOn(globalThis, 'fetch').mockRejectedValue(networkError);

    const request = getNationalParkBoundaries();

    await expect(request).rejects.toBe(networkError);
  });
});
