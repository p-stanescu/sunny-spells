import { afterEach, describe, expect, it, vi } from 'vitest';

import { getNorthYorkMoorsBoundary } from '../../national-park-boundary/getNorthYorkMoorsBoundary.ts';

const northYorkMoorsBoundary = {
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
};

const northYorkMoors = {
  id: 'north-york-moors',
  name: 'North York Moors',
  boundary: northYorkMoorsBoundary,
};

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

describe('getNorthYorkMoorsBoundary', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns the North York Moors boundary from the weather cache', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createWeatherCacheResponse({
        lakeDistrict: {
          id: 'lake-district',
          name: 'Lake District',
        },
        northYorkMoors,
      }),
    );

    const result = await getNorthYorkMoorsBoundary();

    expect(result).toEqual(northYorkMoors);
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledWith('/dev/weather-cache');
  });

  it('returns null when the North York Moors boundary is unavailable', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createWeatherCacheResponse({
        northYorkMoors: {
          id: 'north-york-moors',
          name: 'North York Moors',
        },
      }),
    );

    const result = await getNorthYorkMoorsBoundary();

    expect(result).toBeNull();
  });

  it('returns null when the North York Moors park is unavailable', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      createWeatherCacheResponse({
        lakeDistrict: {
          id: 'lake-district',
          name: 'Lake District',
        },
      }),
    );

    const result = await getNorthYorkMoorsBoundary();

    expect(result).toBeNull();
  });

  it('throws when the backend request is unsuccessful', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, {
        status: 500,
      }),
    );

    const request = getNorthYorkMoorsBoundary();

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

    const request = getNorthYorkMoorsBoundary();

    await expect(request).rejects.toEqual(
      new Error('National park boundary response was invalid'),
    );
  });

  it('propagates a rejected backend request', async () => {
    const networkError = new Error('Network connection failed');

    vi.spyOn(globalThis, 'fetch').mockRejectedValue(networkError);

    const request = getNorthYorkMoorsBoundary();

    await expect(request).rejects.toBe(networkError);
  });
});
