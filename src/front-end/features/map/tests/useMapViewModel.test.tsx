import { useRef } from 'react';
import { Map, type MapEventType, type Subscription } from 'maplibre-gl';
import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createMap } from '../create-map/createMap.ts';
import { useDisplayTemperaturePoints } from '../temperature-points/useDisplayTemperaturePoints.ts';
import { useMapViewModel } from '../useMapViewModel.ts';

vi.mock(import('react'), async (importOriginal) => {
  const react = await importOriginal();
  return { ...react, useRef: vi.fn(react.useRef) };
});
vi.mock('../create-map/createMap.ts', () => ({ createMap: vi.fn() }));
vi.mock('../temperature-points/useDisplayTemperaturePoints.ts', () => ({
  useDisplayTemperaturePoints: vi.fn(),
}));

describe('useMapViewModel', () => {
  const mockCreateMap = vi.mocked(createMap);

  const mockUseDisplayTemperaturePoints = vi.mocked(
    useDisplayTemperaturePoints,
  );

  const container = document.createElement('div');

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

  it('passes the map to the temperature hook only after loading', () => {
    vi.mocked(useRef).mockReturnValue({ current: container });
    const { result } = renderHook(useMapViewModel);

    expect(mockCreateMap).toHaveBeenCalledExactlyOnceWith(container);
    expect(result.current.status).toBe('loading');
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

    expect(result.current.status).toBe('ready');
    expect(mockCreateMap).toHaveBeenCalledOnce();
    expect(mockUseDisplayTemperaturePoints).toHaveBeenLastCalledWith(map);
  });

  it('removes the load listener before releasing the map on unmount', () => {
    vi.mocked(useRef).mockReturnValue({ current: container });
    const { unmount } = renderHook(useMapViewModel);

    unmount();

    expect(mapLoadSubscription.unsubscribe).toHaveBeenCalledOnce();
    expect(map.remove).toHaveBeenCalledOnce();
    expect(
      mapLoadSubscription.unsubscribe.mock.invocationCallOrder[0],
    ).toBeLessThan(map.remove.mock.invocationCallOrder[0]);
  });
});
