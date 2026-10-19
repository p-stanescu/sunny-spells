import { afterEach, describe, expect, it, vi } from 'vitest';

const mapLibreMocks = vi.hoisted(() => {
  let loadListener: (() => void) | undefined;

  const map = {
    addControl: vi.fn(),
    on: vi.fn((_eventName: string, listener: () => void) => {
      loadListener = listener;
    }),
    remove: vi.fn(),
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

vi.mock('../../adapters/map-libre/labels/applyMapLabelStyles.ts', () => ({
  applyMapLabelStyles,
}));

import {
  mountMap,
  unmountMap,
} from '../../adapters/map-libre/lifecycle/mapLibreMapLifecycleAdapter.ts';

describe('mountMap', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('passes the container to MapLibre and reports the initialized map after loading', () => {
    const mapContainer = document.createElement('div');

    const setInitializedMap = vi.fn();

    mountMap(mapContainer, setInitializedMap);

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

    expect(setInitializedMap).not.toHaveBeenCalled();

    loadListener();

    expect(applyMapLabelStyles).toHaveBeenCalledWith(mapLibreMocks.map);
    expect(setInitializedMap).toHaveBeenCalledWith(mapLibreMocks.map);
  });

  it('unmounts one MapLibre map', () => {
    const mapContainer = document.createElement('div');

    const map = mountMap(mapContainer, vi.fn());

    unmountMap(map);

    expect(mapLibreMocks.map.remove).toHaveBeenCalledOnce();
  });
});
