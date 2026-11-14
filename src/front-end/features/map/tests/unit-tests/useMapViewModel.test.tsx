import type { ReactElement } from 'react';
import { act, render, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useMapViewModel } from '../../presentation/hooks/useMapViewModel.ts';

const { map, mapLoadSubscription, createMap } = vi.hoisted(() => {
  const mapLoadSubscription = { unsubscribe: vi.fn() };

  const map = {
    id: 'map',
    remove: vi.fn(),
    on: vi
      .fn<(event: 'load', listener: () => void) => typeof mapLoadSubscription>()
      .mockReturnValue(mapLoadSubscription),
  };

  const createMap = vi.fn().mockReturnValue(map);

  const mocks = { map, mapLoadSubscription, createMap };

  return mocks;
});

vi.mock('../../adapters/createMap.ts', () => {
  const adapter = { createMap };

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
    expect(createMap).not.toHaveBeenCalled();
  });

  it('passes the attached container div to createMap and stores the map only after loading', () => {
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

    expect(createMap).toHaveBeenCalledWith(expect.any(HTMLDivElement));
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

    expect(createMap).toHaveBeenCalledOnce();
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
    ).toBeLessThan(map.remove.mock.invocationCallOrder[0]);
    expect(map.remove).toHaveBeenCalledOnce();
  });
});
