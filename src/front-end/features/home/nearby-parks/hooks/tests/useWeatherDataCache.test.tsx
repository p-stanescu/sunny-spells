import type { PropsWithChildren } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import axios from 'axios';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { GeoLocationWeatherData } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { useWeatherDataCache } from '../useWeatherDataCache.ts';

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
  },
}));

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

function createWrapper(retry: boolean | number = false) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry,
        retryDelay: 0,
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
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetches and returns the weather data cache', async () => {
    vi.mocked(axios.get).mockResolvedValue({
      data: {
        cacheHit: true,
        data: weatherData,
      },
    });

    const { result } = renderHook(() => useWeatherDataCache(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toStrictEqual(weatherData);
    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith('/dev/weather-cache');
  });

  it('returns an error when the request is unsuccessful', async () => {
    const requestError = new Error('Request failed with status code 500');

    vi.mocked(axios.get).mockRejectedValue(requestError);

    const { result } = renderHook(() => useWeatherDataCache(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBe(requestError);

    expect(result.current.data).toBeUndefined();
  });

  it('returns an error when Axios rejects', async () => {
    const networkError = new Error('Network connection failed');

    vi.mocked(axios.get).mockRejectedValue(networkError);

    const { result } = renderHook(() => useWeatherDataCache(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBe(networkError);
    expect(result.current.data).toBeUndefined();
  });

  it('does not repeat a failed weather request', async () => {
    vi.mocked(axios.get).mockRejectedValue(
      new Error('Request failed with status code 500'),
    );

    const { result } = renderHook(() => useWeatherDataCache(), {
      wrapper: createWrapper(3),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(axios.get).toHaveBeenCalledTimes(1);
  });

  it('shares the cached result between hook consumers', async () => {
    vi.mocked(axios.get).mockResolvedValue({
      data: {
        cacheHit: true,
        data: weatherData,
      },
    });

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
    expect(axios.get).toHaveBeenCalledTimes(1);
  });
});
