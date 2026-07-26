import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { createUseMapViewModel } from '../../map-runtime/map-lifecycle/view-models/createUseMapViewModel.ts';

function createMapViewModelTestContext() {
  const map = { id: 'map' };
  let loadListener: (() => void) | undefined;

  const dependencies = {
    createMap: vi.fn(() => map),
    onMapLoad: vi.fn((_map: typeof map, listener: () => void) => {
      loadListener = listener;
    }),
    addNavigationControl: vi.fn(),
    removeMap: vi.fn(),
    applyMapLabelStyles: vi.fn(),
  };

  return {
    dependencies,
    map,
    readLoadListener: () => loadListener,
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
      }),
    );

    expect(dependencies.createMap).not.toHaveBeenCalled();
  });

  it('constructs and configures one map for the mounted container', () => {
    const { dependencies, map, readLoadListener, useMapViewModel } =
      createMapViewModelTestContext();

    const mapContainer = document.createElement('div');

    const mapContainerRef = { current: mapContainer };

    const { rerender, result } = renderHook(() =>
      useMapViewModel({ mapContainerRef }),
    );
    rerender();

    expect(dependencies.createMap).toHaveBeenCalledOnce();
    expect(dependencies.createMap).toHaveBeenCalledWith(mapContainer);
    expect(dependencies.onMapLoad).toHaveBeenCalledWith(
      map,
      expect.any(Function),
    );
    expect(dependencies.addNavigationControl).toHaveBeenCalledWith(map);
    expect(result.current.current).toBe(map);

    act(() => {
      const loadListener = readLoadListener();

      if (loadListener === undefined) {
        throw new Error('The map load listener was not registered');
      }

      loadListener();
    });

    expect(dependencies.applyMapLabelStyles).toHaveBeenCalledWith(map);
  });

  it('replaces the map when the container reference changes', () => {
    const { dependencies, map, useMapViewModel } =
      createMapViewModelTestContext();

    const initialMapContainerRef = {
      current: document.createElement('div'),
    };

    const replacementMapContainerRef = {
      current: document.createElement('div'),
    };

    const { rerender } = renderHook(
      ({ mapContainerRef }) => useMapViewModel({ mapContainerRef }),
      {
        initialProps: {
          mapContainerRef: initialMapContainerRef,
        },
      },
    );

    rerender({
      mapContainerRef: replacementMapContainerRef,
    });

    expect(dependencies.removeMap).toHaveBeenCalledWith(map);
    expect(dependencies.createMap).toHaveBeenCalledTimes(2);
    expect(dependencies.createMap).toHaveBeenNthCalledWith(
      1,
      initialMapContainerRef.current,
    );
    expect(dependencies.createMap).toHaveBeenNthCalledWith(
      2,
      replacementMapContainerRef.current,
    );
  });

  it('removes the map when its consumer unmounts', () => {
    const { dependencies, map, useMapViewModel } =
      createMapViewModelTestContext();

    const { unmount } = renderHook(() =>
      useMapViewModel({
        mapContainerRef: { current: document.createElement('div') },
      }),
    );

    unmount();

    expect(dependencies.removeMap).toHaveBeenCalledOnce();
    expect(dependencies.removeMap).toHaveBeenCalledWith(map);
  });
});
