import type { PropsWithChildren, ReactElement } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { NationalParkBoundaryFeatureCollection } from '../../national-park-boundary/nationalParkBoundaryTypes.ts';

const { applyNationalParkBoundaries } = vi.hoisted(() => ({
  applyNationalParkBoundaries: vi.fn(),
}));

vi.mock('../../national-park-boundary/applyNationalParkBoundaries.ts', () => ({
  applyNationalParkBoundaries,
}));

import { useDisplayNationalParkBoundaries } from '../../national-park-boundary/useDisplayNationalParkBoundaries.ts';

const boundaryFeatureCollection: NationalParkBoundaryFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        id: 'north-york-moors',
        name: 'North York Moors',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [],
      },
    },
  ],
};

const initializedMap = {
  getSource: vi.fn(),
  addSource: vi.fn(),
  addLayer: vi.fn(),
};

/**
 * Creates an isolated React Query client and provider for one hook test.
 *
 * @returns A fresh query client and a wrapper that provides it.
 */
function createQueryTestContext(): {
  queryClient: QueryClient;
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
    queryClient,
    wrapper: Wrapper,
  };
}

describe('useDisplayNationalParkBoundaries', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetches but does not display boundaries without an initialized map', async () => {
    const getNationalParkBoundaries = vi
      .fn()
      .mockResolvedValue(boundaryFeatureCollection);

    const { queryClient, wrapper } = createQueryTestContext();

    const { result } = renderHook(
      () => useDisplayNationalParkBoundaries(null, getNationalParkBoundaries),
      { wrapper },
    );

    await waitFor(() => {
      expect(queryClient.getQueryData(['national-park-boundaries'])).toEqual(
        boundaryFeatureCollection,
      );
    });

    expect(getNationalParkBoundaries).toHaveBeenCalledOnce();
    expect(applyNationalParkBoundaries).not.toHaveBeenCalled();
    expect(result.current.isLoading).toBe(false);
  });

  it('reports loading while boundary data is unavailable without waiting for the map', () => {
    const getNationalParkBoundaries = vi.fn(
      () => new Promise<never>(() => undefined),
    );

    const { wrapper } = createQueryTestContext();

    const { result } = renderHook(
      () => useDisplayNationalParkBoundaries(null, getNationalParkBoundaries),
      { wrapper },
    );

    expect(applyNationalParkBoundaries).not.toHaveBeenCalled();
    expect(result.current.isLoading).toBe(true);
  });

  it('does not display an empty boundary collection', async () => {
    const emptyBoundaryFeatureCollection: NationalParkBoundaryFeatureCollection =
      {
        type: 'FeatureCollection',
        features: [],
      };

    const getNationalParkBoundaries = vi
      .fn()
      .mockResolvedValue(emptyBoundaryFeatureCollection);

    const { queryClient, wrapper } = createQueryTestContext();

    renderHook(
      () =>
        useDisplayNationalParkBoundaries(
          initializedMap,
          getNationalParkBoundaries,
        ),
      { wrapper },
    );

    await waitFor(() => {
      expect(queryClient.getQueryData(['national-park-boundaries'])).toEqual(
        emptyBoundaryFeatureCollection,
      );
    });

    expect(applyNationalParkBoundaries).not.toHaveBeenCalled();
  });

  it('applies fetched boundaries after the map and data are ready', async () => {
    const getNationalParkBoundaries = vi
      .fn()
      .mockResolvedValue(boundaryFeatureCollection);

    const { wrapper } = createQueryTestContext();

    renderHook(
      () =>
        useDisplayNationalParkBoundaries(
          initializedMap,
          getNationalParkBoundaries,
        ),
      { wrapper },
    );

    await waitFor(() => {
      expect(applyNationalParkBoundaries).toHaveBeenCalledWith(
        initializedMap,
        boundaryFeatureCollection,
      );
    });
  });

  it('exposes a boundary query error without retrying', async () => {
    const getNationalParkBoundaries = vi
      .fn()
      .mockRejectedValue(new Error('Boundary request failed'));

    const { wrapper } = createQueryTestContext();

    const { result } = renderHook(
      () =>
        useDisplayNationalParkBoundaries(
          initializedMap,
          getNationalParkBoundaries,
        ),
      { wrapper },
    );

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(getNationalParkBoundaries).toHaveBeenCalledOnce();
  });
});
