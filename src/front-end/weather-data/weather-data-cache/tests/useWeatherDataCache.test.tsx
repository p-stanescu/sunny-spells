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
    url: '/sunny-spells/weather-cache',
    expiresAt: new Date(Date.now() + 60_000).toISOString(),
  },
};

describe('useWeatherDataCache', () => {
  let queryClient: QueryClient;

  const QueryClientWrapper = ({ children }: PropsWithChildren) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );

  beforeEach(() => {
    queryClient = new QueryClient();
    vi.clearAllMocks();
    vi.stubEnv('VITE_API_BASE_URL', '/sunny-spells');
  });

  afterEach(() => {
    queryClient.clear();
    vi.unstubAllEnvs();
  });

  it('does not retry a failed request even when the client enables retries', async () => {
    queryClient.setDefaultOptions({
      queries: { retry: 3, retryDelay: 0 },
    });

    const requestError = new Error('Request failed with status code 500');

    vi.mocked(axios.get).mockRejectedValue(requestError);

    const { result } = renderHook(() => useWeatherDataCache(), {
      wrapper: QueryClientWrapper,
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBe(requestError);
    expect(axios.get).toHaveBeenCalledOnce();
  });

  it('starts loading and shares one fetched snapshot between consumers', async () => {
    vi.mocked(axios.get)
      .mockResolvedValueOnce(R2_SIGNED_URL_RESPONSE)
      .mockResolvedValueOnce({ data: weatherData });

    const firstConsumer = renderHook(() => useWeatherDataCache(), {
      wrapper: QueryClientWrapper,
    });

    const secondConsumer = renderHook(() => useWeatherDataCache(), {
      wrapper: QueryClientWrapper,
    });

    expect(firstConsumer.result.current.isPending).toBe(true);
    expect(secondConsumer.result.current.isPending).toBe(true);

    await waitFor(() => {
      expect(firstConsumer.result.current.isSuccess).toBe(true);
      expect(secondConsumer.result.current.isSuccess).toBe(true);
    });

    expect(firstConsumer.result.current.data).toStrictEqual(weatherData);
    expect(firstConsumer.result.current.data).toBe(
      secondConsumer.result.current.data,
    );
    expect(axios.get).toHaveBeenCalledTimes(2);
  });
});
