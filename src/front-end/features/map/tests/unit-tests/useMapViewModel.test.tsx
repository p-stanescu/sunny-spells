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
      notifyMapInitialized: (initializedMap: typeof map) => void,
    ) => {
      notifyMapInitialized(map);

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

  it('does not mount a map when no div attaches the container ref', () => {
    const { mountMap, unmountMap } = setupMapViewModelTest();

    const { result } = renderHook(() => useMapViewModel(mountMap, unmountMap));

    expect(result.current.mapContainerRef.current).toBeNull();
    expect(result.current.initializedMap).toBeNull();
    expect(mountMap).not.toHaveBeenCalled();
  });

  it('passes the attached container div to mountMap and stores the initialized map', () => {
    const { mountMap, unmountMap } = setupMapViewModelTest();

    /**
     * Imitates MapPage by attaching mapContainerRef to a rendered div and
     * exposing whether the initialization callback updated state.
     *
     * @returns A `ReactElement` using the map container reference.
     */
    const TestMapPage = (): ReactElement => {
      const { initializedMap, mapContainerRef } = useMapViewModel(
        mountMap,
        unmountMap,
      );

      const mapIsInitialized = initializedMap !== null;

      return (
        <div
          ref={mapContainerRef}
          data-map-is-initialized={String(mapIsInitialized)}
        />
      );
    };

    const { rerender } = render(<TestMapPage />);

    rerender(<TestMapPage />);

    expect(mountMap).toHaveBeenCalledOnce();
    expect(mountMap).toHaveBeenCalledWith(
      expect.any(HTMLDivElement),
      expect.any(Function),
    );
    expect(
      document.querySelector('[data-map-is-initialized="true"]'),
    ).not.toBeNull();
  });

  it('releases the mounted map when the component owning its div unmounts', () => {
    const { map, mountMap, unmountMap } = setupMapViewModelTest();

    /**
     * Imitates MapPage by attaching mapContainerRef to a rendered div.
     *
     * @returns A `ReactElement` using the map container reference.
     */
    const TestMapPage = (): ReactElement => {
      const { mapContainerRef } = useMapViewModel(mountMap, unmountMap);

      return <div ref={mapContainerRef} />;
    };

    const { unmount } = render(<TestMapPage />);

    unmount();

    expect(unmountMap).toHaveBeenCalledOnce();
    expect(unmountMap).toHaveBeenCalledWith(map);
  });
});
