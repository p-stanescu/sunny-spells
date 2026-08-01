import type { PropsWithChildren, ReactElement } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { TemperatureData } from '../../temperature-points/temperaturePointTypes.ts';

const { getTemperatureData } = vi.hoisted(() => ({
  getTemperatureData: vi.fn(),
}));

vi.mock('../../temperature-points/getTemperatureData.ts', () => ({
  getTemperatureData,
}));

import { useTemperatureData } from '../../temperature-points/useTemperatureData.ts';

const temperatureData: TemperatureData = {
  generatedAt: '2026-08-01T12:00:00.000Z',
  nationalParks: {},
};

/**
 * Creates an isolated React Query provider for one temperature hook test.
 *
 * @returns A wrapper component containing a fresh query client.
 */
function createWrapper(): (properties: PropsWithChildren) => ReactElement {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  /**
   * Provides the isolated query client to a rendered hook.
   *
   * @param properties - The hook wrapper properties.
   * @returns The children wrapped by `QueryClientProvider`.
   */
  function Wrapper({ children }: PropsWithChildren): ReactElement {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  }

  return Wrapper;
}

describe('useTemperatureData', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('does not request temperatures before the boundary request settles', () => {
    const { result } = renderHook(() => useTemperatureData(false), {
      wrapper: createWrapper(),
    });

    expect(result.current.fetchStatus).toBe('idle');
    expect(getTemperatureData).not.toHaveBeenCalled();
  });

  it('loads temperatures after the boundary request settles', async () => {
    getTemperatureData.mockResolvedValue(temperatureData);

    const { result } = renderHook(() => useTemperatureData(true), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(temperatureData);
    expect(getTemperatureData).toHaveBeenCalledOnce();
  });

  it('exposes a temperature request failure without retrying', async () => {
    const requestError = new Error('Temperature request failed');

    getTemperatureData.mockRejectedValue(requestError);

    const { result } = renderHook(() => useTemperatureData(true), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBe(requestError);
    expect(getTemperatureData).toHaveBeenCalledOnce();
  });
});
