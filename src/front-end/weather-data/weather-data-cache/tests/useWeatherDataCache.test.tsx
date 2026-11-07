import type { PropsWithChildren } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import axios from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useWeatherDataCache } from '../useWeatherDataCache.ts';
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
