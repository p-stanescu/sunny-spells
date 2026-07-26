import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { createUseMapDataLayerLifecycle } from '../../map-runtime/data-layer-lifecycle/view-models/createUseMapDataLayerLifecycle.ts';

const weatherData: GeoLocationWeatherData = {
  generatedAt: '2026-07-25T12:00:00.000Z',
  nationalParks: {},
};

function createMapDataLayerLifecycleTestContext(styleLoaded: boolean = true) {
  const map = { id: 'map' };
  let loadListener: (() => void) | undefined;

  let onceLoadListener: (() => void) | undefined;

  const mapEvents = {
    onMapLoad: vi.fn((_map: typeof map, listener: () => void) => {
      loadListener = listener;
    }),
    onceMapLoad: vi.fn((_map: typeof map, listener: () => void) => {
      onceLoadListener = listener;
    }),
    isStyleLoaded: vi.fn(() => styleLoaded),
  };

  const dataLayerOperations = {
    initializeNationalParkBoundaryLayers: vi.fn(),
    initializeWeatherPointLayers: vi.fn(),
    updateNationalParkBoundarySource: vi.fn(),
    updateWeatherPointSource: vi.fn(),
  };

  const dependencies = {
    mapEvents,
    dataLayerOperations,
  };

  return {
    dataLayerOperations,
    map,
    mapEvents,
    mapInstanceRef: { current: map },
    readLoadListener: () => loadListener,
    readOnceLoadListener: () => onceLoadListener,
    useMapDataLayerLifecycle: createUseMapDataLayerLifecycle(dependencies),
  };
}

describe('useMapDataLayerLifecycle', () => {
  it('initializes both data-layer groups when the map loads', () => {
    const {
      dataLayerOperations,
      map,
      mapEvents,
      mapInstanceRef,
      readLoadListener,
      useMapDataLayerLifecycle,
    } = createMapDataLayerLifecycleTestContext();

    renderHook(() =>
      useMapDataLayerLifecycle({
        mapInstanceRef,
        weatherData: undefined,
      }),
    );

    expect(mapEvents.onMapLoad).toHaveBeenCalledWith(map, expect.any(Function));

    act(() => {
      const loadListener = readLoadListener();

      if (loadListener === undefined) {
        throw new Error('The map load listener was not registered');
      }

      loadListener();
    });

    expect(
      dataLayerOperations.initializeNationalParkBoundaryLayers,
    ).toHaveBeenCalledWith(map);
    expect(
      dataLayerOperations.initializeWeatherPointLayers,
    ).toHaveBeenCalledWith(map);
  });

  it('synchronizes both data layers immediately when the style is loaded', () => {
    const {
      dataLayerOperations,
      map,
      mapEvents,
      mapInstanceRef,
      useMapDataLayerLifecycle,
    } = createMapDataLayerLifecycleTestContext();

    renderHook(() =>
      useMapDataLayerLifecycle({
        mapInstanceRef,
        weatherData,
      }),
    );

    expect(mapEvents.isStyleLoaded).toHaveBeenCalledWith(map);
    expect(
      dataLayerOperations.updateNationalParkBoundarySource,
    ).toHaveBeenCalledWith(map, weatherData);
    expect(dataLayerOperations.updateWeatherPointSource).toHaveBeenCalledWith(
      map,
      weatherData,
    );
    expect(mapEvents.onceMapLoad).not.toHaveBeenCalled();
  });

  it('waits for the map load event before synchronizing an unloaded style', () => {
    const {
      dataLayerOperations,
      map,
      mapEvents,
      mapInstanceRef,
      readOnceLoadListener,
      useMapDataLayerLifecycle,
    } = createMapDataLayerLifecycleTestContext(false);

    renderHook(() =>
      useMapDataLayerLifecycle({
        mapInstanceRef,
        weatherData,
      }),
    );

    expect(mapEvents.onceMapLoad).toHaveBeenCalledWith(
      map,
      expect.any(Function),
    );
    expect(
      dataLayerOperations.updateNationalParkBoundarySource,
    ).not.toHaveBeenCalled();
    expect(dataLayerOperations.updateWeatherPointSource).not.toHaveBeenCalled();

    act(() => {
      const onceLoadListener = readOnceLoadListener();

      if (onceLoadListener === undefined) {
        throw new Error('The one-time map load listener was not registered');
      }

      onceLoadListener();
    });

    expect(
      dataLayerOperations.updateNationalParkBoundarySource,
    ).toHaveBeenCalledWith(map, weatherData);
    expect(dataLayerOperations.updateWeatherPointSource).toHaveBeenCalledWith(
      map,
      weatherData,
    );
  });

  it('does nothing until a map instance is available', () => {
    const { mapEvents, useMapDataLayerLifecycle } =
      createMapDataLayerLifecycleTestContext();

    renderHook(() =>
      useMapDataLayerLifecycle({
        mapInstanceRef: { current: null },
        weatherData,
      }),
    );

    expect(mapEvents.onMapLoad).not.toHaveBeenCalled();
    expect(mapEvents.isStyleLoaded).not.toHaveBeenCalled();
  });

  it('does not synchronize data-layer sources until weather data is available', () => {
    const {
      dataLayerOperations,
      mapEvents,
      mapInstanceRef,
      useMapDataLayerLifecycle,
    } = createMapDataLayerLifecycleTestContext();

    renderHook(() =>
      useMapDataLayerLifecycle({
        mapInstanceRef,
        weatherData: undefined,
      }),
    );

    expect(mapEvents.isStyleLoaded).not.toHaveBeenCalled();
    expect(
      dataLayerOperations.updateNationalParkBoundarySource,
    ).not.toHaveBeenCalled();
    expect(dataLayerOperations.updateWeatherPointSource).not.toHaveBeenCalled();
  });
});
