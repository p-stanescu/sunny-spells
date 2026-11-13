import { afterEach, describe, expect, it, vi } from 'vitest';

const mapLibreMocks = vi.hoisted(() => {
  let loadListener: (() => void) | undefined;

  const map = {
    addControl: vi.fn(),
    on: vi.fn((_eventName: string, listener: () => void) => {
      if (_eventName === 'load') {
        loadListener = listener;
      }
      return { unsubscribe: vi.fn() };
    }),
    remove: vi.fn(),
    addSprite: vi.fn(),
  };

  const navigationControl = {
    name: 'navigation-control',
  };

  const geolocationControl = {
    name: 'geolocation-control',
  };

  const MapConstructor = vi.fn(function MapConstructor() {
    return map;
  });

  const NavigationControl = vi.fn(function NavigationControl() {
    return navigationControl;
  });

  const GeolocateControl = vi.fn(function GeolocateControl() {
    return geolocationControl;
  });

  const readLoadListener = (): (() => void) | undefined => {
    const currentLoadListener = loadListener;

    return currentLoadListener;
  };

  return {
    map,
    MapConstructor,
    geolocationControl,
    GeolocateControl,
    navigationControl,
    NavigationControl,
    readLoadListener,
  };
});

const { applyMapLabelStyles } = vi.hoisted(() => ({
  applyMapLabelStyles: vi.fn(),
}));

vi.mock('maplibre-gl', () => ({
  setWorkerUrl: vi.fn(),
  Map: mapLibreMocks.MapConstructor,
  GeolocateControl: mapLibreMocks.GeolocateControl,
  NavigationControl: mapLibreMocks.NavigationControl,
}));

vi.mock('../../adapters/labels/applyMapLabelStyles.ts', () => ({
  applyMapLabelStyles,
}));

import { mountMap } from '../../adapters/mapLifecycleAdapter.ts';

describe('mountMap', () => {
  afterEach(() => {
    vi.clearAllMocks();
    vi.restoreAllMocks();
  });

  it('passes the container to MapLibre and applies label styles after loading', () => {
    const mapContainer = document.createElement('div');

    const lifecycle = mountMap(mapContainer);

    const onReady = vi.fn();
    lifecycle.subscribeToReady(onReady);

    expect(mapLibreMocks.MapConstructor).toHaveBeenCalledWith({
      container: mapContainer,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      bounds: [
        [-6.5, 49.8],
        [2, 61],
      ],
      fitBoundsOptions: { padding: 16 },
    });
    expect(mapLibreMocks.map.on).toHaveBeenCalledWith(
      'load',
      expect.any(Function),
    );
    expect(mapLibreMocks.NavigationControl).toHaveBeenCalledWith({
      showCompass: false,
    });
    expect(mapLibreMocks.GeolocateControl).toHaveBeenCalledWith({
      positionOptions: {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 10_000,
      },
      fitBoundsOptions: {
        maxZoom: 15,
        speed: 1.2,
      },
      trackUserLocation: false,
      showAccuracyCircle: true,
      showUserLocation: true,
    });
    expect(mapLibreMocks.map.addControl).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        onAdd: expect.any(Function),
        onRemove: expect.any(Function),
      }),
      'bottom-right',
    );
    expect(mapLibreMocks.map.addControl).toHaveBeenNthCalledWith(
      2,
      mapLibreMocks.geolocationControl,
      'bottom-right',
    );
    expect(mapLibreMocks.map.addControl).toHaveBeenNthCalledWith(
      3,
      expect.objectContaining({
        onAdd: expect.any(Function),
        onRemove: expect.any(Function),
      }),
      'bottom-right',
    );

    const loadListener = mapLibreMocks.readLoadListener();

    if (loadListener === undefined) {
      throw new Error('The map load listener was not registered');
    }

    expect(applyMapLabelStyles).not.toHaveBeenCalled();
    expect(mapLibreMocks.map.addSprite).not.toHaveBeenCalled();

    expect(onReady).not.toHaveBeenCalled();
    loadListener();
    expect(onReady).toHaveBeenCalledOnce();

    expect(applyMapLabelStyles).toHaveBeenCalledWith(mapLibreMocks.map);
    expect(mapLibreMocks.map.addSprite).toHaveBeenCalledExactlyOnceWith(
      'temperatures',
      new URL('/map/temperature-markers/sprite', window.location.href).href,
    );
  });

  it('unmounts one MapLibre map', () => {
    const mapContainer = document.createElement('div');

    const map = mountMap(mapContainer);

    map.remove();

    expect(mapLibreMocks.map.remove).toHaveBeenCalledOnce();
  });
});
