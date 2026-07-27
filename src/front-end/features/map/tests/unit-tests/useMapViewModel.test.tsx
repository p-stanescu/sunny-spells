import type { ReactElement } from 'react';
import { render, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useMapViewModel } from '../../map-lifecycle/view-models/useMapViewModel.ts';

function setupMapViewModelTest() {
  const map = {
    id: 'map',
  };

  const mountMap = vi.fn(
    (
      _mapContainer: HTMLDivElement,
      notifyMapLoaded: (loadedMap: typeof map) => void,
    ) => {
      notifyMapLoaded(map);

      return map;
    },
  );

  const unmountMap = vi.fn();

  return {
    map,
    mountMap,
    unmountMap,
  };
}

describe('useMapViewModel', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('does not mount a map when its returned container ref is not rendered', () => {
    const { mountMap, unmountMap } = setupMapViewModelTest();

    const { result } = renderHook(() => useMapViewModel(mountMap, unmountMap));

    expect(result.current.mapContainerRef.current).toBeNull();
    expect(result.current.loadedMap).toBeNull();
    expect(mountMap).not.toHaveBeenCalled();
  });

  it('mounts one map in its rendered container', () => {
    const { mountMap, unmountMap } = setupMapViewModelTest();

    /**
     * Attaches the view-model's render data to a test-only map element.
     *
     * @returns A `ReactElement` using the map container reference.
     */
    const MapViewModelConsumer = (): ReactElement => {
      const { loadedMap, mapContainerRef } = useMapViewModel(
        mountMap,
        unmountMap,
      );

      const mapHasLoaded = loadedMap !== null;

      return (
        <div ref={mapContainerRef} data-map-has-loaded={String(mapHasLoaded)} />
      );
    };

    const { rerender } = render(<MapViewModelConsumer />);

    rerender(<MapViewModelConsumer />);

    expect(mountMap).toHaveBeenCalledOnce();
    expect(mountMap).toHaveBeenCalledWith(
      expect.any(HTMLDivElement),
      expect.any(Function),
    );
    expect(
      document.querySelector('[data-map-has-loaded="true"]'),
    ).not.toBeNull();
  });

  it('runs the map cleanup when its consumer unmounts', () => {
    const { map, mountMap, unmountMap } = setupMapViewModelTest();

    /**
     * Attaches the view-model's render data to a test-only map element.
     *
     * @returns A `ReactElement` using the map container reference.
     */
    const MapViewModelConsumer = (): ReactElement => {
      const { mapContainerRef } = useMapViewModel(mountMap, unmountMap);

      return <div ref={mapContainerRef} />;
    };

    const { unmount } = render(<MapViewModelConsumer />);

    unmount();

    expect(unmountMap).toHaveBeenCalledOnce();
    expect(unmountMap).toHaveBeenCalledWith(map);
  });
});
