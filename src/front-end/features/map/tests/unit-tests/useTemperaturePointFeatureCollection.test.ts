import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useTemperaturePointFeatureCollection } from '../../temperature-points/useTemperaturePointFeatureCollection.ts';
import type { TemperatureData } from '../../temperature-points/temperaturePointTypes.ts';

describe('useTemperaturePointFeatureCollection', () => {
  it('does not create GeoJSON before temperature data arrives', () => {
    const { result } = renderHook(() =>
      useTemperaturePointFeatureCollection(undefined),
    );

    expect(result.current).toBeUndefined();
  });

  it('creates and memoizes GeoJSON after temperature data arrives', () => {
    const temperatureData: TemperatureData = {
      generatedAt: '2026-08-01T12:00:00.000Z',
      nationalParks: {},
    };

    const { rerender, result } = renderHook(
      ({ data }) => useTemperaturePointFeatureCollection(data),
      {
        initialProps: {
          data: temperatureData,
        },
      },
    );

    const firstFeatureCollection = result.current;

    rerender({
      data: temperatureData,
    });

    expect(result.current).toBe(firstFeatureCollection);
    expect(result.current).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });
});
