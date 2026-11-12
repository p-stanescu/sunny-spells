import { afterEach, describe, expect, it, vi } from 'vitest';
import { createPendingImage } from './fixtures/createPendingImage.ts';
import { temperatures } from './fixtures/temperaturePoints.ts';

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
    setMissingStyleImageResolver: vi.fn(),
    loadImage: vi.fn(),
    hasImage: vi.fn().mockReturnValue(false),
    addImage: vi.fn(),
    getSource: vi.fn(),
    getLayer: vi.fn(),
    addSource: vi.fn(),
    addLayer: vi.fn(),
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
    mapLibreMocks.map.getSource.mockReset();
    mapLibreMocks.map.loadImage.mockReset();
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

    expect(onReady).not.toHaveBeenCalled();
    loadListener();
    expect(onReady).toHaveBeenCalledOnce();

    expect(applyMapLabelStyles).toHaveBeenCalledWith(mapLibreMocks.map);
  });

  it('unmounts one MapLibre map', () => {
    const mapContainer = document.createElement('div');

    const map = mountMap(mapContainer);

    map.remove();
    expect(
      mapLibreMocks.map.setMissingStyleImageResolver,
    ).toHaveBeenLastCalledWith(null);

    expect(mapLibreMocks.map.remove).toHaveBeenCalledOnce();
  });

  describe('temperature resource lifecycle', () => {
    it('ignores a pending marker when the lifecycle removes the map', async () => {
      const imageRequest = createPendingImage();
      mapLibreMocks.map.loadImage.mockReturnValue(imageRequest.promise);
      const lifecycle = mountMap(document.createElement('div'));

      const [resolveImage] =
        mapLibreMocks.map.setMissingStyleImageResolver.mock.calls[0];

      const loadingImage = resolveImage('weather-temperature-marker');

      lifecycle.remove();
      imageRequest.resolve({ data: new Image(192, 240) });
      await loadingImage;

      expect(mapLibreMocks.map.addImage).not.toHaveBeenCalled();
      expect(mapLibreMocks.map.remove).toHaveBeenCalledOnce();
    });

    it.each(['before', 'after'] as const)(
      'keeps the latest weather when it changes %s the marker image finishes',
      async (updateTiming) => {
        const imageRequest = createPendingImage();
        mapLibreMocks.map.loadImage.mockReturnValue(imageRequest.promise);
        const lifecycle = mountMap(document.createElement('div'));

        const [resolveImage] =
          mapLibreMocks.map.setMissingStyleImageResolver.mock.calls[0];

        await lifecycle.displayTemperaturePoints(temperatures);
        const loadingImage = resolveImage('weather-temperature-marker');

        const setData = vi.fn().mockResolvedValue(undefined);
        mapLibreMocks.map.getSource.mockReturnValue({ setData });
        const refreshedTemperatures = {
          ...temperatures,
          features: temperatures.features.map((point) => ({
            ...point,
            properties: {
              ...point.properties,
              temperature: 20,
              temperatureLabel: '20°C',
            },
          })),
        };

        if (updateTiming === 'before') {
          await lifecycle.displayTemperaturePoints(refreshedTemperatures);
          imageRequest.resolve({ data: new Image(192, 240) });
          await loadingImage;
        } else {
          imageRequest.resolve({ data: new Image(192, 240) });
          await loadingImage;
          await lifecycle.displayTemperaturePoints(refreshedTemperatures);
        }

        expect(setData).toHaveBeenCalledExactlyOnceWith(refreshedTemperatures);
        expect(mapLibreMocks.map.loadImage).toHaveBeenCalledOnce();
        expect(mapLibreMocks.map.addImage).toHaveBeenCalledOnce();
        expect(mapLibreMocks.map.addSource).toHaveBeenCalledOnce();
        expect(mapLibreMocks.map.addLayer).toHaveBeenCalledTimes(4);
      },
    );
  });
});
