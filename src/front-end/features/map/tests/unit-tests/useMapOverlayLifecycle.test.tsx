import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { createUseMapOverlayLifecycle } from '../../map-runtime/overlay-lifecycle/view-models/createUseMapOverlayLifecycle.ts';

const weatherData: GeoLocationWeatherData = {
  generatedAt: '2026-07-25T12:00:00.000Z',
  nationalParks: {},
};

function createMapOverlayLifecycleTestContext(styleLoaded: boolean = true) {
  const map = { id: 'map' };
  let loadListener: (() => void) | undefined;

  let onceLoadListener: (() => void) | undefined;

  const dependencies = {
    onMapLoad: vi.fn((_map: typeof map, listener: () => void) => {
      loadListener = listener;
    }),
    onceMapLoad: vi.fn((_map: typeof map, listener: () => void) => {
      onceLoadListener = listener;
    }),
    isStyleLoaded: vi.fn(() => styleLoaded),
    initializeNationalParkBoundaryLayers: vi.fn(),
    initializeWeatherPointLayers: vi.fn(),
    updateNationalParkBoundarySource: vi.fn(),
    updateWeatherPointSource: vi.fn(),
  };

  return {
    dependencies,
    map,
    mapInstanceRef: { current: map },
    readLoadListener: () => loadListener,
    readOnceLoadListener: () => onceLoadListener,
    useMapOverlayLifecycle: createUseMapOverlayLifecycle(dependencies),
  };
}

describe('useMapOverlayLifecycle', () => {
  it('initializes both overlay layer groups when the map loads', () => {
    const {
      dependencies,
      map,
      mapInstanceRef,
      readLoadListener,
      useMapOverlayLifecycle,
    } = createMapOverlayLifecycleTestContext();

    renderHook(() =>
      useMapOverlayLifecycle({
        mapInstanceRef,
        weatherData: undefined,
      }),
    );

    expect(dependencies.onMapLoad).toHaveBeenCalledWith(
      map,
      expect.any(Function),
    );

    act(() => {
      const loadListener = readLoadListener();

      if (loadListener === undefined) {
        throw new Error('The map load listener was not registered');
      }

      loadListener();
    });

    expect(
      dependencies.initializeNationalParkBoundaryLayers,
    ).toHaveBeenCalledWith(map);
    expect(dependencies.initializeWeatherPointLayers).toHaveBeenCalledWith(map);
  });

  it('synchronizes both overlays immediately when the style is loaded', () => {
    const { dependencies, map, mapInstanceRef, useMapOverlayLifecycle } =
      createMapOverlayLifecycleTestContext();

    renderHook(() =>
      useMapOverlayLifecycle({
        mapInstanceRef,
        weatherData,
      }),
    );

    expect(dependencies.isStyleLoaded).toHaveBeenCalledWith(map);
    expect(dependencies.updateNationalParkBoundarySource).toHaveBeenCalledWith(
      map,
      weatherData,
    );
    expect(dependencies.updateWeatherPointSource).toHaveBeenCalledWith(
      map,
      weatherData,
    );
    expect(dependencies.onceMapLoad).not.toHaveBeenCalled();
  });

  it('waits for the map load event before synchronizing an unloaded style', () => {
    const {
      dependencies,
      map,
      mapInstanceRef,
      readOnceLoadListener,
      useMapOverlayLifecycle,
    } = createMapOverlayLifecycleTestContext(false);

    renderHook(() =>
      useMapOverlayLifecycle({
        mapInstanceRef,
        weatherData,
      }),
    );

    expect(dependencies.onceMapLoad).toHaveBeenCalledWith(
      map,
      expect.any(Function),
    );
    expect(
      dependencies.updateNationalParkBoundarySource,
    ).not.toHaveBeenCalled();
    expect(dependencies.updateWeatherPointSource).not.toHaveBeenCalled();

    act(() => {
      const onceLoadListener = readOnceLoadListener();

      if (onceLoadListener === undefined) {
        throw new Error('The one-time map load listener was not registered');
      }

      onceLoadListener();
    });

    expect(dependencies.updateNationalParkBoundarySource).toHaveBeenCalledWith(
      map,
      weatherData,
    );
    expect(dependencies.updateWeatherPointSource).toHaveBeenCalledWith(
      map,
      weatherData,
    );
  });

  it('does nothing until a map instance is available', () => {
    const { dependencies, useMapOverlayLifecycle } =
      createMapOverlayLifecycleTestContext();

    renderHook(() =>
      useMapOverlayLifecycle({
        mapInstanceRef: { current: null },
        weatherData,
      }),
    );

    expect(dependencies.onMapLoad).not.toHaveBeenCalled();
    expect(dependencies.isStyleLoaded).not.toHaveBeenCalled();
  });

  it('does not synchronize overlay sources until weather data is available', () => {
    const { dependencies, mapInstanceRef, useMapOverlayLifecycle } =
      createMapOverlayLifecycleTestContext();

    renderHook(() =>
      useMapOverlayLifecycle({
        mapInstanceRef,
        weatherData: undefined,
      }),
    );

    expect(dependencies.isStyleLoaded).not.toHaveBeenCalled();
    expect(
      dependencies.updateNationalParkBoundarySource,
    ).not.toHaveBeenCalled();
    expect(dependencies.updateWeatherPointSource).not.toHaveBeenCalled();
  });
});
