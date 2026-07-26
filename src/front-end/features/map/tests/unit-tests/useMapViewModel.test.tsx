import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { createUseMapViewModel } from '../../map-runtime/view-models/createUseMapViewModel.ts';

const weatherData: GeoLocationWeatherData = {
  generatedAt: '2026-07-25T12:00:00.000Z',
  nationalParks: {},
};

function createMapViewModelTestContext({
  styleLoaded = true,
}: {
  styleLoaded?: boolean;
} = {}) {
  const map = { id: 'map' };
  let loadListener: (() => void) | undefined;

  let onceLoadListener: (() => void) | undefined;

  const dependencies = {
    createMap: vi.fn(() => map),
    onMapLoad: vi.fn((_map: typeof map, listener: () => void) => {
      loadListener = listener;
    }),
    onceMapLoad: vi.fn((_map: typeof map, listener: () => void) => {
      onceLoadListener = listener;
    }),
    addNavigationControl: vi.fn(),
    removeMap: vi.fn(),
    isStyleLoaded: vi.fn(() => styleLoaded),
    applyMapLabelStyles: vi.fn(),
    initializeNationalParkBoundaryLayers: vi.fn(),
    initializeWeatherPointLayers: vi.fn(),
    updateNationalParkBoundarySource: vi.fn(),
    updateWeatherPointSource: vi.fn(),
  };

  return {
    dependencies,
    map,
    readLoadListener: () => loadListener,
    readOnceLoadListener: () => onceLoadListener,
    useMapViewModel: createUseMapViewModel(dependencies),
  };
}

describe('useMapViewModel', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('does not construct a map without a mounted container', () => {
    const { dependencies, useMapViewModel } = createMapViewModelTestContext();

    renderHook(() =>
      useMapViewModel({
        mapContainerRef: { current: null },
        weatherData,
      }),
    );

    expect(dependencies.createMap).not.toHaveBeenCalled();
  });

  it('constructs and configures one map for the mounted container', () => {
    const { dependencies, map, readLoadListener, useMapViewModel } =
      createMapViewModelTestContext();

    const mapContainer = document.createElement('div');

    const mapContainerRef = { current: mapContainer };

    const { rerender } = renderHook(() =>
      useMapViewModel({ mapContainerRef, weatherData: undefined }),
    );
    rerender();

    expect(dependencies.createMap).toHaveBeenCalledOnce();
    expect(dependencies.createMap).toHaveBeenCalledWith(mapContainer);
    expect(dependencies.onMapLoad).toHaveBeenCalledWith(
      map,
      expect.any(Function),
    );
    expect(dependencies.addNavigationControl).toHaveBeenCalledWith(map);

    act(() => {
      const loadListener = readLoadListener();

      if (loadListener === undefined) {
        throw new Error('The map load listener was not registered');
      }

      loadListener();
    });

    expect(dependencies.applyMapLabelStyles).toHaveBeenCalledWith(map);
    expect(
      dependencies.initializeNationalParkBoundaryLayers,
    ).toHaveBeenCalledWith(map);
    expect(dependencies.initializeWeatherPointLayers).toHaveBeenCalledWith(map);
  });

  it('updates both map sources immediately when the style is loaded', () => {
    const { dependencies, map, useMapViewModel } =
      createMapViewModelTestContext();

    renderHook(() =>
      useMapViewModel({
        mapContainerRef: { current: document.createElement('div') },
        weatherData,
      }),
    );

    expect(dependencies.isStyleLoaded).toHaveBeenCalledWith(map);
    expect(
      dependencies.initializeNationalParkBoundaryLayers,
    ).toHaveBeenCalledWith(map);
    expect(dependencies.updateNationalParkBoundarySource).toHaveBeenCalledWith(
      map,
      weatherData,
    );
    expect(dependencies.initializeWeatherPointLayers).toHaveBeenCalledWith(map);
    expect(dependencies.updateWeatherPointSource).toHaveBeenCalledWith(
      map,
      weatherData,
    );
    expect(dependencies.onceMapLoad).not.toHaveBeenCalled();
  });

  it('waits for an unloaded style before updating both map sources', () => {
    const { dependencies, map, readOnceLoadListener, useMapViewModel } =
      createMapViewModelTestContext({ styleLoaded: false });

    renderHook(() =>
      useMapViewModel({
        mapContainerRef: { current: document.createElement('div') },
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

  it('does not update map sources until weather data is available', () => {
    const { dependencies, useMapViewModel } = createMapViewModelTestContext();

    renderHook(() =>
      useMapViewModel({
        mapContainerRef: { current: document.createElement('div') },
        weatherData: undefined,
      }),
    );

    expect(dependencies.isStyleLoaded).not.toHaveBeenCalled();
    expect(
      dependencies.updateNationalParkBoundarySource,
    ).not.toHaveBeenCalled();
    expect(dependencies.updateWeatherPointSource).not.toHaveBeenCalled();
  });

  it('removes the map when its consumer unmounts', () => {
    const { dependencies, map, useMapViewModel } =
      createMapViewModelTestContext();

    const { unmount } = renderHook(() =>
      useMapViewModel({
        mapContainerRef: { current: document.createElement('div') },
        weatherData: undefined,
      }),
    );

    unmount();

    expect(dependencies.removeMap).toHaveBeenCalledOnce();
    expect(dependencies.removeMap).toHaveBeenCalledWith(map);
  });
});
