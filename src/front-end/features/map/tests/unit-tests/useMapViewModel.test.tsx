import type { ReactElement } from 'react';
import { act, render, renderHook } from '@testing-library/react';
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

  it('does not construct a map when its returned container ref is not rendered', () => {
    const { dependencies, useMapViewModel } = createMapViewModelTestContext();

    const { result } = renderHook(useMapViewModel);

    expect(result.current.mapContainerRef.current).toBeNull();
    expect(dependencies.createMap).not.toHaveBeenCalled();
  });

  it('constructs and configures one map for its rendered container', () => {
    const { dependencies, map, readLoadListener, useMapViewModel } =
      createMapViewModelTestContext();

    /**
     * Attaches the view-model's render data to a test-only map element.
     *
     * @returns A `ReactElement` using the map container reference.
     */
    const MapViewModelConsumer = (): ReactElement => {
      const { mapContainerRef } = useMapViewModel();

      return <div ref={mapContainerRef} />;
    };

    const { rerender } = render(<MapViewModelConsumer />);

    rerender(<MapViewModelConsumer />);

    expect(dependencies.createMap).toHaveBeenCalledOnce();
    expect(dependencies.createMap).toHaveBeenCalledWith(
      expect.any(HTMLDivElement),
    );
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
  });

  it('removes the map when its consumer unmounts', () => {
    const { dependencies, map, useMapViewModel } =
      createMapViewModelTestContext();

    /**
     * Attaches the view-model's render data to a test-only map element.
     *
     * @returns A `ReactElement` using the map container reference.
     */
    const MapViewModelConsumer = (): ReactElement => {
      const { mapContainerRef } = useMapViewModel();

      return <div ref={mapContainerRef} />;
    };

    const { unmount } = render(<MapViewModelConsumer />);

    unmount();

    expect(dependencies.removeMap).toHaveBeenCalledOnce();
    expect(dependencies.removeMap).toHaveBeenCalledWith(map);
  });
});
