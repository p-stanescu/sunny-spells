import type { ReactElement } from 'react';
import { act, render, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useMapViewModel } from '../../presentation/hooks/useMapViewModel.ts';

const { map, mapLoadSubscription, mountMap, unmountMap } = vi.hoisted(() => {
  const mapLoadSubscription = { unsubscribe: vi.fn() };

  const map = {
    id: 'map',
    on: vi
      .fn<
        (eventName: 'load', listener: () => void) => typeof mapLoadSubscription
      >()
      .mockReturnValue(mapLoadSubscription),
  };

  const mountMap = vi.fn().mockReturnValue(map);

  const unmountMap = vi.fn();

  const mocks = { map, mapLoadSubscription, mountMap, unmountMap };

  return mocks;
});

vi.mock('../../adapters/map-libre/mapLifecycleAdapter.ts', () => {
  const adapter = { mountMap, unmountMap };

  return adapter;
});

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

  it('passes the attached container div to mountMap and stores the map only after loading', () => {
    /**
     * Imitates MapPage by attaching mapContainerRef to a rendered div and
     * exposing whether the map load event updated state.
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

    expect(mountMap).toHaveBeenCalledWith(expect.any(HTMLDivElement));
    expect(map.on).toHaveBeenCalledExactlyOnceWith(
      'load',
      expect.any(Function),
    );
    expect(
      document.querySelector('[data-map-is-initialized="false"]'),
    ).not.toBeNull();

    const [, handleMapLoad] = map.on.mock.calls[0];

    act(() => handleMapLoad());
    rerender(<TestMapPage />);

    expect(mountMap).toHaveBeenCalledOnce();
    expect(
      document.querySelector('[data-map-is-initialized="true"]'),
    ).not.toBeNull();
  });

  it('removes the load listener before releasing the map when its component unmounts', () => {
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

    expect(mapLoadSubscription.unsubscribe).toHaveBeenCalledOnce();
    expect(
      mapLoadSubscription.unsubscribe.mock.invocationCallOrder[0],
    ).toBeLessThan(unmountMap.mock.invocationCallOrder[0]);
    expect(unmountMap).toHaveBeenCalledOnce();
    expect(unmountMap).toHaveBeenCalledWith(map);
  });
});
