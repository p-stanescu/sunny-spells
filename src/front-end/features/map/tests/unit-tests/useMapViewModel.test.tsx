import type { ReactElement } from 'react';
import { act, render, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useMapViewModel } from '../../presentation/hooks/useMapViewModel.ts';

const {
  map,
  mapLoadSubscription,
  createMap,
  useDisplayNationalParkBoundaries,
  useDisplayTemperaturePoints,
} = vi.hoisted(() => {
  const mapLoadSubscription = { unsubscribe: vi.fn() };

  const map = {
    remove: vi.fn(),
    on: vi
      .fn<(event: 'load', listener: () => void) => typeof mapLoadSubscription>()
      .mockReturnValue(mapLoadSubscription),
  };

  return {
    map,
    mapLoadSubscription,
    createMap: vi.fn().mockReturnValue(map),
    useDisplayNationalParkBoundaries: vi.fn(),
    useDisplayTemperaturePoints: vi.fn(),
  };
});

vi.mock('../../adapters/createMap.ts', () => ({ createMap }));
vi.mock(
  '../../national-park-boundary/useDisplayNationalParkBoundaries.ts',
  () => ({
    useDisplayNationalParkBoundaries,
  }),
);
vi.mock('../../temperature-points/useDisplayTemperaturePoints.ts', () => ({
  useDisplayTemperaturePoints,
}));

function TestMapPage(): ReactElement {
  const { status, mapContainerRef } = useMapViewModel();

  return <div ref={mapContainerRef} data-map-status={status} />;
}

describe('useMapViewModel', () => {
  beforeEach(() => vi.clearAllMocks());

  it('does not mount a map when no div attaches the container ref', () => {
    const { result } = renderHook(() => useMapViewModel());

    expect(result.current.mapContainerRef.current).toBeNull();
    expect(result.current.status).toBe('loading');
    expect(createMap).not.toHaveBeenCalled();
  });

  it('coordinates both display hooks with the map only after loading', () => {
    const { container, rerender } = render(<TestMapPage />);

    expect(createMap).toHaveBeenCalledWith(container.firstChild);
    expect(map.on).toHaveBeenCalledExactlyOnceWith(
      'load',
      expect.any(Function),
    );
    expect(container.firstElementChild?.getAttribute('data-map-status')).toBe(
      'loading',
    );
    expect(useDisplayNationalParkBoundaries).toHaveBeenCalledExactlyOnceWith(
      null,
    );
    expect(useDisplayTemperaturePoints).toHaveBeenCalledExactlyOnceWith(null);

    const [, handleMapLoad] = map.on.mock.calls[0];
    act(() => handleMapLoad());
    rerender(<TestMapPage />);

    expect(createMap).toHaveBeenCalledOnce();
    expect(container.firstElementChild?.getAttribute('data-map-status')).toBe(
      'ready',
    );
    expect(useDisplayNationalParkBoundaries).toHaveBeenLastCalledWith(map);
    expect(useDisplayTemperaturePoints).toHaveBeenLastCalledWith(map);
  });

  it('removes the load listener before releasing the map when its component unmounts', () => {
    const { unmount } = render(<TestMapPage />);

    unmount();

    expect(mapLoadSubscription.unsubscribe).toHaveBeenCalledOnce();
    expect(
      mapLoadSubscription.unsubscribe.mock.invocationCallOrder[0],
    ).toBeLessThan(map.remove.mock.invocationCallOrder[0]);
    expect(map.remove).toHaveBeenCalledOnce();
  });
});
