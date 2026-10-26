import { describe, expect, it, vi, type Mock } from 'vitest';
import { displayTemperaturePointsOnMap } from '../../adapters/map-libre/temperatures/displayTemperaturePointsOnMap.ts';
import type { TemperaturePointFeatureCollection } from '../../temperature-points/display-temperatures/types/temperatureTypes.ts';

const temperatures: TemperaturePointFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        id: 'fylingdales',
        name: 'Fylingdales',
        parkName: 'North York Moors',
        populationRank: 0,
        temperature: 15,
        temperatureLabel: '15°C',
      },
      geometry: { type: 'Point', coordinates: [-0.67, 54.36] },
    },
  ],
};

function createMap(): {
  image: HTMLImageElement;
  map: {
    getSource: Mock;
    addSource: Mock;
    addLayer: Mock;
    hasImage: Mock;
    loadImage: Mock;
    addImage: Mock;
  };
} {
  const image = new Image(1254, 1254);

  const map = {
    getSource: vi.fn(),
    addSource: vi.fn(),
    addLayer: vi.fn(),
    hasImage: vi.fn().mockReturnValue(false),
    loadImage: vi.fn().mockResolvedValue({ data: image }),
    addImage: vi.fn(),
  };

  return { map, image };
}

describe('displayTemperaturePointsOnMap', () => {
  it('loads the bundled marker before adding temperature layers', async () => {
    const { map, image } = createMap();

    const display = displayTemperaturePointsOnMap(map, temperatures);

    expect(map.addLayer).not.toHaveBeenCalled();
    expect(await display).toEqual({ ok: true, value: null });
    expect(map.loadImage).toHaveBeenCalledWith(
      expect.stringContaining('temperature-location.webp'),
    );
    expect(map.addImage).toHaveBeenCalledWith(
      'weather-temperature-marker',
      image,
      { pixelRatio: 1254 / 24 },
    );
    expect(map.addSource).toHaveBeenCalledWith('weather-points', {
      type: 'geojson',
      data: temperatures,
    });
    expect(map.addLayer).toHaveBeenCalledTimes(4);
    expect(map.addImage.mock.invocationCallOrder[0]).toBeLessThan(
      map.addLayer.mock.invocationCallOrder[0],
    );
  });

  it('reuses a registered marker when readings change', async () => {
    const { map } = createMap();

    const setData = vi.fn();
    map.hasImage.mockReturnValue(true);
    map.getSource.mockReturnValue({ setData });

    await displayTemperaturePointsOnMap(map, temperatures);

    expect(setData).toHaveBeenCalledWith(temperatures);
    expect(map.loadImage).not.toHaveBeenCalled();
    expect(map.addImage).not.toHaveBeenCalled();
  });

  it('clears readings without loading an image for an empty collection', async () => {
    const { map } = createMap();

    const setData = vi.fn();
    map.getSource.mockReturnValue({ setData });
    const emptyTemperatures: TemperaturePointFeatureCollection = {
      type: 'FeatureCollection',
      features: [],
    };

    await displayTemperaturePointsOnMap(map, emptyTemperatures);

    expect(setData).toHaveBeenCalledWith(emptyTemperatures);
    expect(map.loadImage).not.toHaveBeenCalled();
  });

  it('returns an image-loading failure without adding incomplete markers', async () => {
    const { map } = createMap();

    const error = new Error('Marker image unavailable');
    map.loadImage.mockRejectedValue(error);

    const result = await displayTemperaturePointsOnMap(map, temperatures);

    expect(result).toEqual({ ok: false, error });
    expect(map.addImage).not.toHaveBeenCalled();
    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });

  it('ignores a pending image after the display is cancelled', async () => {
    const { map } = createMap();

    const controller = new AbortController();

    const display = displayTemperaturePointsOnMap(
      map,
      temperatures,
      controller.signal,
    );
    controller.abort();

    await display;

    expect(map.addImage).not.toHaveBeenCalled();
    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });
});
