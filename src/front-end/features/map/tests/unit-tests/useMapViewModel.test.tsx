import type { ReactElement } from 'react';
import { render, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useMapViewModel } from '../../presentation/hooks/useMapViewModel.ts';

const { map, mountMap, unmountMap } = vi.hoisted(() => {
  const map = { id: 'map' };

  const mountMap = vi.fn(
    (_container: HTMLDivElement, onReady: (readyMap: typeof map) => void) => {
      onReady(map);
      return map;
    },
  );

  const unmountMap = vi.fn();

  const mocks = { map, mountMap, unmountMap };

  return mocks;
});

vi.mock(
  '../../adapters/map-libre/lifecycle/mapLibreMapLifecycleAdapter.ts',
  () => {
    const adapter = { mountMap, unmountMap };

    return adapter;
  },
);

describe('useMapViewModel', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not mount a map when no div attaches the container ref', () => {
    const { result } = renderHook(() => useMapViewModel());

    expect(result.current.mapContainerRef.current).toBeNull();
    expect(result.current.initializedMap).toBeNull();
    expect(mountMap).not.toHaveBeenCalled();
  });

  it('passes the attached container div to mountMap and stores the initialized map', () => {
    /**
     * Imitates MapPage by attaching mapContainerRef to a rendered div and
     * exposing whether the initialization callback updated state.
     *
     * @returns A `ReactElement` using the map container reference.
     */
    const TestMapPage = (): ReactElement => {
      const { initializedMap, mapContainerRef } = useMapViewModel();

      const mapIsInitialized = initializedMap !== null;

      const mapElement = (
        <div
          ref={mapContainerRef}
          data-map-is-initialized={String(mapIsInitialized)}
        />
      );

      return mapElement;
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
    /**
     * Imitates MapPage by attaching mapContainerRef to a rendered div.
     *
     * @returns A `ReactElement` using the map container reference.
     */
    const TestMapPage = (): ReactElement => {
      const { mapContainerRef } = useMapViewModel();

      const mapElement = <div ref={mapContainerRef} />;

      return mapElement;
    };

    const { unmount } = render(<TestMapPage />);

    unmount();

    expect(unmountMap).toHaveBeenCalledOnce();
    expect(unmountMap).toHaveBeenCalledWith(map);
  });
});
