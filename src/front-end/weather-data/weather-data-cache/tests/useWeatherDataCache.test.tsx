import type { PropsWithChildren } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import axios from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  useWeatherDataCache,
  WEATHER_DATA_CACHE_QUERY_KEY,
} from '../useWeatherDataCache.ts';
import { weatherData } from './weatherDataCacheFixture.ts';

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
  },
}));

const R2_SIGNED_URL_RESPONSE = {
  data: {
    url: '/dev/weather-cache',
    expiresAt: '2026-08-17T18:00:00.000Z',
  },
};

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
    vi.stubEnv('VITE_API_BASE_URL', '/sunny-spells');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('uses the single weather-data cache key', () => {
    expect(WEATHER_DATA_CACHE_QUERY_KEY).toStrictEqual(['weather-data-cache']);
  });

  it('fetches and returns the weather-data snapshot', async () => {
    vi.mocked(axios.get)
      .mockResolvedValueOnce(R2_SIGNED_URL_RESPONSE)
      .mockResolvedValueOnce({ data: weatherData });

    const { result } = renderHook(() => useWeatherDataCache(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toStrictEqual(weatherData);
    expect(axios.get).toHaveBeenCalledTimes(2);
    expect(axios.get).toHaveBeenNthCalledWith(
      1,
      '/sunny-spells/r2-signed-url',
      { params: { asset: 'weather-data-cache' } },
    );
    expect(axios.get).toHaveBeenNthCalledWith(2, '/dev/weather-cache');
  });

  it('reports a missing API base URL without making a request', async () => {
    vi.stubEnv('VITE_API_BASE_URL', undefined);

    const { result } = renderHook(() => useWeatherDataCache(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toEqual(
      new Error('VITE_API_BASE_URL must be configured'),
    );
    expect(axios.get).not.toHaveBeenCalled();
  });

  it('reports an invalid signed URL response', async () => {
    vi.mocked(axios.get).mockResolvedValueOnce({
      data: { url: 123, expiresAt: '2026-08-17T18:00:00.000Z' },
    });

    const { result } = renderHook(() => useWeatherDataCache(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toEqual(
      new Error('url: Invalid input: expected string, received number'),
    );
    expect(axios.get).toHaveBeenCalledOnce();
  });

  it('reports an invalid weather data response', async () => {
    vi.mocked(axios.get)
      .mockResolvedValueOnce(R2_SIGNED_URL_RESPONSE)
      .mockResolvedValueOnce({ data: {} });

    const { result } = renderHook(() => useWeatherDataCache(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error?.message).toContain('generatedAt');
    expect(axios.get).toHaveBeenCalledTimes(2);
  });

  it('does not retry a failed request', async () => {
    const requestError = new Error('Request failed with status code 500');

    vi.mocked(axios.get).mockRejectedValue(requestError);

    const { result } = renderHook(() => useWeatherDataCache(), {
      wrapper: createWrapper(3),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBe(requestError);
    expect(axios.get).toHaveBeenCalledOnce();
  });

  it('shares one request and one snapshot between consumers', async () => {
    vi.mocked(axios.get)
      .mockResolvedValueOnce(R2_SIGNED_URL_RESPONSE)
      .mockResolvedValueOnce({ data: weatherData });

    const wrapper = createWrapper();

    const firstConsumer = renderHook(() => useWeatherDataCache(), {
      wrapper,
    });

    const secondConsumer = renderHook(() => useWeatherDataCache(), {
      wrapper,
    });

    await waitFor(() => {
      expect(firstConsumer.result.current.isSuccess).toBe(true);
      expect(secondConsumer.result.current.isSuccess).toBe(true);
    });

    expect(firstConsumer.result.current.data).toBe(
      secondConsumer.result.current.data,
    );
    expect(axios.get).toHaveBeenCalledTimes(2);
  });
});
