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

import { useNationalParkBoundariesQuery } from '../../national-park-boundary/useNationalParkBoundariesQuery.ts';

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

describe('useNationalParkBoundariesQuery', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('loads boundaries when rendered', async () => {
    getNationalParkBoundaries.mockResolvedValue(nationalParkBoundaries);

    const { result } = renderHook(() => useNationalParkBoundariesQuery(), {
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

    const { result } = renderHook(() => useNationalParkBoundariesQuery(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBe(requestError);
    expect(getNationalParkBoundaries).toHaveBeenCalledOnce();
  });
});
