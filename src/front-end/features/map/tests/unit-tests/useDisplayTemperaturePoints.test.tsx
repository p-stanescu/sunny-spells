import type { PropsWithChildren, ReactElement } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { TemperatureData } from '../../temperature-points/temperaturePointTypes.ts';

const { applyTemperaturePoints } = vi.hoisted(() => ({
  applyTemperaturePoints: vi.fn(),
}));

vi.mock('../../temperature-points/applyTemperaturePoints.ts', () => ({
  applyTemperaturePoints,
}));

import { useDisplayTemperaturePoints } from '../../temperature-points/useDisplayTemperaturePoints.ts';

const temperatureData: TemperatureData = {
  generatedAt: '2026-08-01T12:00:00.000Z',
  nationalParks: {
    northYorkMoors: {
      name: 'North York Moors',
      points: [
        {
          id: 'fylingdales',
          name: 'Fylingdales',
          coordinate: {
            lat: 54.35857,
            lon: -0.66999,
          },
          populationRank: 0,
          weather: {
            temperature: {
              value: 14.6,
              unit: 'celsius',
            },
          },
        },
      ],
    },
  },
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

describe('useDisplayTemperaturePoints', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetches but does not display temperatures without an initialized map', async () => {
    const getTemperatureData = vi.fn().mockResolvedValue(temperatureData);

    const { queryClient, wrapper } = createQueryTestContext();

    renderHook(() => useDisplayTemperaturePoints(null, getTemperatureData), {
      wrapper,
    });

    await waitFor(() => {
      expect(queryClient.getQueryData(['map-temperature-data'])).toEqual(
        temperatureData,
      );
    });

    expect(getTemperatureData).toHaveBeenCalledOnce();
    expect(applyTemperaturePoints).not.toHaveBeenCalled();
  });

  it('does not display temperatures while their data is unavailable', () => {
    const getTemperatureData = vi.fn(() => new Promise<never>(() => undefined));

    const { wrapper } = createQueryTestContext();

    renderHook(
      () => useDisplayTemperaturePoints(initializedMap, getTemperatureData),
      { wrapper },
    );

    expect(applyTemperaturePoints).not.toHaveBeenCalled();
  });

  it('applies fetched temperatures after the map and data are ready', async () => {
    const getTemperatureData = vi.fn().mockResolvedValue(temperatureData);

    const { wrapper } = createQueryTestContext();

    renderHook(
      () => useDisplayTemperaturePoints(initializedMap, getTemperatureData),
      { wrapper },
    );

    await waitFor(() => {
      expect(applyTemperaturePoints).toHaveBeenCalledWith(initializedMap, {
        type: 'FeatureCollection',
        features: [
          {
            type: 'Feature',
            properties: {
              id: 'fylingdales',
              name: 'Fylingdales',
              parkName: 'North York Moors',
              populationRank: 0,
              temperature: 15,
              temperatureLabel: '15°C',
            },
            geometry: {
              type: 'Point',
              coordinates: [-0.66999, 54.35857],
            },
          },
        ],
      });
    });
  });

  it('passes an empty collection to the map so old temperatures can be cleared', async () => {
    const emptyTemperatureData: TemperatureData = {
      generatedAt: '2026-08-01T12:00:00.000Z',
      nationalParks: {},
    };

    const getTemperatureData = vi.fn().mockResolvedValue(emptyTemperatureData);

    const { wrapper } = createQueryTestContext();

    renderHook(
      () => useDisplayTemperaturePoints(initializedMap, getTemperatureData),
      { wrapper },
    );

    await waitFor(() => {
      expect(applyTemperaturePoints).toHaveBeenCalledWith(initializedMap, {
        type: 'FeatureCollection',
        features: [],
      });
    });
  });
});
