import type { PropsWithChildren, ReactElement } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useTemperatureData } from '../../temperature-points/useTemperatureData.ts';
import type { TemperatureData } from '../../temperature-points/temperaturePointTypes.ts';

const temperatureData: TemperatureData = {
  generatedAt: '2026-08-01T12:00:00.000Z',
  nationalParks: {},
};

/**
 * Creates an isolated React Query client and provider for one hook test.
 *
 * @returns A fresh query client and a wrapper that provides it.
 */
function createQueryTestContext(): {
  wrapper: (properties: PropsWithChildren) => ReactElement;
} {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  function Wrapper({ children }: PropsWithChildren): ReactElement {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  }

  return {
    wrapper: Wrapper,
  };
}

describe('useTemperatureData', () => {
  it('starts loading without depending on an initialized map', () => {
    const getTemperatureData = vi.fn(() => new Promise<never>(() => undefined));

    const { wrapper } = createQueryTestContext();

    const { result } = renderHook(
      () => useTemperatureData(getTemperatureData),
      { wrapper },
    );

    expect(result.current.temperatureData).toBeUndefined();
    expect(result.current.isLoading).toBe(true);
    expect(result.current.isError).toBe(false);
  });

  it('returns fetched temperature data', async () => {
    const getTemperatureData = vi.fn().mockResolvedValue(temperatureData);

    const { wrapper } = createQueryTestContext();

    const { result } = renderHook(
      () => useTemperatureData(getTemperatureData),
      { wrapper },
    );

    await waitFor(() => {
      expect(result.current.temperatureData).toEqual(temperatureData);
    });

    expect(getTemperatureData).toHaveBeenCalledOnce();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.isError).toBe(false);
  });

  it('returns a query error without retrying', async () => {
    const getTemperatureData = vi
      .fn()
      .mockRejectedValue(new Error('Temperature request failed'));

    const { wrapper } = createQueryTestContext();

    const { result } = renderHook(
      () => useTemperatureData(getTemperatureData),
      { wrapper },
    );

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(getTemperatureData).toHaveBeenCalledOnce();
    expect(result.current.temperatureData).toBeUndefined();
  });
});
