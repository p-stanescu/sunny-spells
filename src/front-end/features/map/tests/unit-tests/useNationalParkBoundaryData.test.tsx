import type { PropsWithChildren, ReactElement } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useNationalParkBoundaryData } from '../../national-park-boundary/useNationalParkBoundaryData.ts';
import type { NationalParks } from '../../national-park-boundary/nationalParkBoundaryTypes.ts';

const nationalParks: NationalParks = {
  northYorkMoors: {
    id: 'north-york-moors',
    name: 'North York Moors',
  },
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

describe('useNationalParkBoundaryData', () => {
  it('starts loading without depending on an initialized map', () => {
    const getNationalParkBoundaries = vi.fn(
      () => new Promise<never>(() => undefined),
    );

    const { wrapper } = createQueryTestContext();

    const { result } = renderHook(
      () => useNationalParkBoundaryData(getNationalParkBoundaries),
      { wrapper },
    );

    expect(result.current.nationalParks).toBeUndefined();
    expect(result.current.isLoading).toBe(true);
    expect(result.current.isError).toBe(false);
  });

  it('returns fetched boundary data', async () => {
    const getNationalParkBoundaries = vi.fn().mockResolvedValue(nationalParks);

    const { wrapper } = createQueryTestContext();

    const { result } = renderHook(
      () => useNationalParkBoundaryData(getNationalParkBoundaries),
      { wrapper },
    );

    await waitFor(() => {
      expect(result.current.nationalParks).toEqual(nationalParks);
    });

    expect(getNationalParkBoundaries).toHaveBeenCalledOnce();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.isError).toBe(false);
  });

  it('returns a query error without retrying', async () => {
    const getNationalParkBoundaries = vi
      .fn()
      .mockRejectedValue(new Error('Boundary request failed'));

    const { wrapper } = createQueryTestContext();

    const { result } = renderHook(
      () => useNationalParkBoundaryData(getNationalParkBoundaries),
      { wrapper },
    );

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(getNationalParkBoundaries).toHaveBeenCalledOnce();
    expect(result.current.nationalParks).toBeUndefined();
  });
});
