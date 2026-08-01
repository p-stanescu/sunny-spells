import type { PropsWithChildren } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { NationalParkBoundary } from '../../national-park-boundary/nationalParkBoundaryTypes.ts';

const { getNationalParkBoundaries } = vi.hoisted(() => ({
  getNationalParkBoundaries: vi.fn(),
}));

vi.mock('../../national-park-boundary/getNationalParkBoundaries.ts', () => ({
  getNationalParkBoundaries,
}));

import { useNationalParkBoundaries } from '../../national-park-boundary/useNationalParkBoundaries.ts';

const nationalParkBoundary: NationalParkBoundary = {
  id: 'north-york-moors',
  name: 'North York Moors',
  boundary: {
    type: 'Polygon',
    coordinates: [],
  },
};

const nationalParkBoundaries = [nationalParkBoundary];

/**
 * Creates an isolated React Query provider for one hook test.
 *
 * @returns A wrapper component containing a fresh query client.
 */
function createWrapper() {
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
   * @param props - The hook wrapper's React children.
   * @returns The children wrapped by `QueryClientProvider`.
   */
  return function Wrapper({ children }: PropsWithChildren) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };
}

describe('useNationalParkBoundaries', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('does not request boundaries before the map is ready', () => {
    const { result } = renderHook(() => useNationalParkBoundaries(false), {
      wrapper: createWrapper(),
    });

    expect(result.current.fetchStatus).toBe('idle');
    expect(getNationalParkBoundaries).not.toHaveBeenCalled();
  });

  it('loads boundaries after the map is ready', async () => {
    getNationalParkBoundaries.mockResolvedValue(nationalParkBoundaries);

    const { result } = renderHook(() => useNationalParkBoundaries(true), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(nationalParkBoundaries);
    expect(getNationalParkBoundaries).toHaveBeenCalledOnce();
  });

  it('exposes a boundary loading failure without retrying', async () => {
    const requestError = new Error('Boundary request failed');

    getNationalParkBoundaries.mockRejectedValue(requestError);

    const { result } = renderHook(() => useNationalParkBoundaries(true), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBe(requestError);
    expect(getNationalParkBoundaries).toHaveBeenCalledOnce();
  });
});
