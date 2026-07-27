import type { PropsWithChildren } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { NationalParkBoundary } from '../../national-park-boundary/nationalParkBoundaryTypes.ts';

const { getNorthYorkMoorsBoundary } = vi.hoisted(() => ({
  getNorthYorkMoorsBoundary: vi.fn(),
}));

vi.mock('../../national-park-boundary/getNorthYorkMoorsBoundary.ts', () => ({
  getNorthYorkMoorsBoundary,
}));

import { useNorthYorkMoorsBoundary } from '../../national-park-boundary/useNorthYorkMoorsBoundary.ts';

const nationalParkBoundary: NationalParkBoundary = {
  id: 'north-york-moors',
  name: 'North York Moors',
  boundary: {
    type: 'Polygon',
    coordinates: [],
  },
};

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

describe('useNorthYorkMoorsBoundary', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('does not request the boundary before the map is ready', () => {
    const { result } = renderHook(() => useNorthYorkMoorsBoundary(false), {
      wrapper: createWrapper(),
    });

    expect(result.current.fetchStatus).toBe('idle');
    expect(getNorthYorkMoorsBoundary).not.toHaveBeenCalled();
  });

  it('loads the boundary after the map is ready', async () => {
    getNorthYorkMoorsBoundary.mockResolvedValue(nationalParkBoundary);

    const { result } = renderHook(() => useNorthYorkMoorsBoundary(true), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(nationalParkBoundary);
    expect(getNorthYorkMoorsBoundary).toHaveBeenCalledOnce();
  });

  it('exposes a boundary loading failure without retrying', async () => {
    const requestError = new Error('Boundary request failed');

    getNorthYorkMoorsBoundary.mockRejectedValue(requestError);

    const { result } = renderHook(() => useNorthYorkMoorsBoundary(true), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBe(requestError);
    expect(getNorthYorkMoorsBoundary).toHaveBeenCalledOnce();
  });
});
