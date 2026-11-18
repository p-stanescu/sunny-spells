import type { ReactElement } from 'react';
import type { MapEventType, Subscription } from 'maplibre-gl';
import { act, render, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useMapViewModel } from '../../presentation/hooks/useMapViewModel.ts';

const {
  map,
  mapLoadSubscription,
  createMap,
  useDisplayNationalParkBoundaries,
  useDisplayTemperaturePoints,
} = await vi.hoisted(async () => {
  const { Map } = await import('maplibre-gl');

  const mapLoadSubscription = {
    unsubscribe: vi.fn<Subscription['unsubscribe']>(),
  } satisfies Subscription;

  const map = vi.mockObject(Map.prototype);
  map.on.mockReturnValue(mapLoadSubscription);

  return {
    map,
    mapLoadSubscription,
    createMap: vi
      .fn<typeof import('../../adapters/createMap.ts').createMap>()
      .mockReturnValue(map),
    useDisplayNationalParkBoundaries:
      vi.fn<
        typeof import('../../national-park-boundary/useDisplayNationalParkBoundaries.ts').useDisplayNationalParkBoundaries
      >(),
    useDisplayTemperaturePoints:
      vi.fn<
        typeof import('../../temperature-points/useDisplayTemperaturePoints.ts').useDisplayTemperaturePoints
      >(),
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

    const loadEvent: MapEventType['load'] = {
      type: 'load',
      target: map,
      originalEvent: undefined,
    };
    act(() => handleMapLoad(loadEvent));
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
