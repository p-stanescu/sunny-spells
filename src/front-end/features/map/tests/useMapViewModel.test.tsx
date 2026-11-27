import type { ReactElement } from 'react';
import { Map, type MapEventType, type Subscription } from 'maplibre-gl';
import { act, render, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createMap } from '../create-map/createMap.ts';
import { useDisplayNationalParkBoundaries } from '../national-park-boundary/useDisplayNationalParkBoundaries.ts';
import { useDisplayTemperaturePoints } from '../temperature-points/useDisplayTemperaturePoints.ts';
import { useMapViewModel } from '../useMapViewModel.ts';

vi.mock('../create-map/createMap.ts', () => ({ createMap: vi.fn() }));
vi.mock(
  '../national-park-boundary/useDisplayNationalParkBoundaries.ts',
  () => ({
    useDisplayNationalParkBoundaries: vi.fn(),
  }),
);
vi.mock('../temperature-points/useDisplayTemperaturePoints.ts', () => ({
  useDisplayTemperaturePoints: vi.fn(),
}));

const TestMapPage = (): ReactElement => {
  const { status, mapContainerRef } = useMapViewModel();

  return <div ref={mapContainerRef} data-map-status={status} />;
};

describe('useMapViewModel', () => {
  const mockCreateMap = vi.mocked(createMap);

  const mockUseDisplayNationalParkBoundaries = vi.mocked(
    useDisplayNationalParkBoundaries,
  );

  const mockUseDisplayTemperaturePoints = vi.mocked(
    useDisplayTemperaturePoints,
  );

  const map = vi.mockObject(Map.prototype);

  const mapLoadSubscription = {
    unsubscribe: vi.fn<Subscription['unsubscribe']>(),
  } satisfies Subscription;

  beforeEach(() => {
    vi.resetAllMocks();
    mockCreateMap.mockReturnValue(map);
    map.on.mockReturnValue(mapLoadSubscription);
  });

  it('does not create a map when no element attaches the container ref', () => {
    const { result } = renderHook(useMapViewModel);

    expect(result.current.mapContainerRef.current).toBeNull();
    expect(result.current.status).toBe('loading');
    expect(mockCreateMap).not.toHaveBeenCalled();
  });

  it('coordinates both display hooks with the map only after loading', () => {
    const { container } = render(<TestMapPage />);

    const mapContainer = container.firstElementChild;

    expect(mockCreateMap).toHaveBeenCalledExactlyOnceWith(mapContainer);
    expect(mapContainer?.getAttribute('data-map-status')).toBe('loading');
    expect(
      mockUseDisplayNationalParkBoundaries,
    ).toHaveBeenCalledExactlyOnceWith(null);
    expect(mockUseDisplayTemperaturePoints).toHaveBeenCalledExactlyOnceWith(
      null,
    );

    const [, handleMapLoad] = map.on.mock.calls[0];

    expect(map.on).toHaveBeenCalledExactlyOnceWith('load', handleMapLoad);

    const loadEvent = {
      type: 'load',
      target: map,
      originalEvent: undefined,
    } satisfies MapEventType['load'];

    act(() => handleMapLoad(loadEvent));

    expect(mapContainer?.getAttribute('data-map-status')).toBe('ready');
    expect(mockCreateMap).toHaveBeenCalledOnce();
    expect(mockUseDisplayNationalParkBoundaries).toHaveBeenLastCalledWith(map);
    expect(mockUseDisplayTemperaturePoints).toHaveBeenLastCalledWith(map);
  });

  it('removes the load listener before releasing the map on unmount', () => {
    const { unmount } = render(<TestMapPage />);

    unmount();

    expect(mapLoadSubscription.unsubscribe).toHaveBeenCalledOnce();
    expect(map.remove).toHaveBeenCalledOnce();
    expect(
      mapLoadSubscription.unsubscribe.mock.invocationCallOrder[0],
    ).toBeLessThan(map.remove.mock.invocationCallOrder[0]);
  });
});
