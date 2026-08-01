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

  const MapConstructor = vi.fn(function MapConstructor() {
    return map;
  });

  const NavigationControl = vi.fn(function NavigationControl() {
    return navigationControl;
  });

  const readLoadListener = (): (() => void) | undefined => {
    const currentLoadListener = loadListener;

    return currentLoadListener;
  };

  return {
    map,
    MapConstructor,
    navigationControl,
    NavigationControl,
    readLoadListener,
  };
});

const { applyMapLabelStyles } = vi.hoisted(() => ({
  applyMapLabelStyles: vi.fn(),
}));

vi.mock('maplibre-gl', () => ({
  default: {
    Map: mapLibreMocks.MapConstructor,
    NavigationControl: mapLibreMocks.NavigationControl,
  },
}));

vi.mock('../../map-labels/applyMapLabelStyles.ts', () => ({
  applyMapLabelStyles,
}));

import {
  mountMap,
  unmountMap,
} from '../../map-lifecycle/adapters/map-libre/mapLibreMapLifecycleAdapter.ts';

describe('mountMap', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('passes the container to MapLibre and reports the initialized map after loading', () => {
    const mapContainer = document.createElement('div');

    const notifyMapInitialized = vi.fn();

    mountMap(mapContainer, notifyMapInitialized);

    expect(mapLibreMocks.MapConstructor).toHaveBeenCalledWith({
      container: mapContainer,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: [-3.2, 55.2],
      zoom: 6,
    });
    expect(mapLibreMocks.map.on).toHaveBeenCalledWith(
      'load',
      expect.any(Function),
    );
    expect(mapLibreMocks.NavigationControl).toHaveBeenCalledWith({
      showCompass: false,
    });
    expect(mapLibreMocks.map.addControl).toHaveBeenCalledWith(
      mapLibreMocks.navigationControl,
      'bottom-right',
    );

    const loadListener = mapLibreMocks.readLoadListener();

    if (loadListener === undefined) {
      throw new Error('The map load listener was not registered');
    }

    expect(notifyMapInitialized).not.toHaveBeenCalled();

    loadListener();

    expect(applyMapLabelStyles).toHaveBeenCalledWith(mapLibreMocks.map);
    expect(notifyMapInitialized).toHaveBeenCalledWith(mapLibreMocks.map);
  });

  it('unmounts one MapLibre map', () => {
    const mapContainer = document.createElement('div');

    const map = mountMap(mapContainer, vi.fn());

    unmountMap(map);

    expect(mapLibreMocks.map.remove).toHaveBeenCalledOnce();
  });
});
