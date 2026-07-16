import type { PropsWithChildren } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { GeoLocationWeatherData } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { useWeatherDataCache } from '../useWeatherDataCache.ts';

const weatherData: GeoLocationWeatherData = {
  generatedAt: '2026-07-16T10:58:59.243Z',
  nationalParks: {
    northYorkMoors: {
      id: 'north-york-moors',
      name: 'North York Moors',
      designation: 'national-park',
      points: [
        {
          id: 'fylingdales',
          name: 'Fylingdales',
          coordinate: {
            lat: 54.35857,
            lon: -0.66999,
          },
          type: 'metoffice-auto-weather-station',
          zone: 'north-east',
          populationRank: 0,
          weather: {
            temperature: {
              value: 14.1,
              unit: 'celsius',
            },
          },
        },
      ],
    },
  },
} as unknown as GeoLocationWeatherData;

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return function Wrapper({ children }: PropsWithChildren) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };
}

describe('useWeatherDataCache', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches and returns the weather data cache', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          cacheHit: true,
          data: weatherData,
        }),
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
          },
        },
      ),
    );

    const { result } = renderHook(() => useWeatherDataCache(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toStrictEqual(weatherData);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith('/dev/weather-cache');
  });

  it('returns an error when the request is unsuccessful', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, {
        status: 500,
        statusText: 'Internal Server Error',
      }),
    );

    const { result } = renderHook(() => useWeatherDataCache(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toEqual(
      new Error('Weather data request failed with status 500'),
    );

    expect(result.current.data).toBeUndefined();
  });

  it('returns an error when fetch rejects', async () => {
    const networkError = new Error('Network connection failed');

    vi.spyOn(globalThis, 'fetch').mockRejectedValue(networkError);

    const { result } = renderHook(() => useWeatherDataCache(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBe(networkError);
    expect(result.current.data).toBeUndefined();
  });

  it('shares the cached result between hook consumers', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          cacheHit: true,
          data: weatherData,
        }),
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
          },
        },
      ),
    );

    const wrapper = createWrapper();

    const firstHook = renderHook(() => useWeatherDataCache(), {
      wrapper,
    });

    await waitFor(() => {
      expect(firstHook.result.current.isSuccess).toBe(true);
    });

    const secondHook = renderHook(() => useWeatherDataCache(), {
      wrapper,
    });

    await waitFor(() => {
      expect(secondHook.result.current.isSuccess).toBe(true);
    });

    expect(secondHook.result.current.data).toStrictEqual(weatherData);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
