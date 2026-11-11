import { describe, expect, it, vi } from 'vitest';
import {
  displayTemperaturePointsOnMap,
  loadTemperatureMarkerImage,
} from '../../adapters/map-libre/temperatures/displayTemperaturePointsOnMap.ts';
import type { TemperaturePointFeatureCollection } from '../../temperature-points/display-temperatures/types/temperatureTypes.ts';
import { createTemperatureMap } from './fixtures/createTemperatureMap.ts';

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

describe('displayTemperaturePointsOnMap', () => {
  describe('success test cases', () => {
    it.each([undefined, { id: 'national-park-boundaries-label' }])(
      'loads the pin before its source and layers, preserving park label priority when the layer is %j',
      async (parkLabelLayer) => {
        const { map, image } = createTemperatureMap();
        map.getLayer.mockReturnValue(parkLabelLayer);

        const pendingMarkerImage = loadTemperatureMarkerImage(map);

        expect(map.addImage).not.toHaveBeenCalled();
        expect(map.addSource).not.toHaveBeenCalled();
        expect(map.addLayer).not.toHaveBeenCalled();

        const markerImage = await pendingMarkerImage;

        displayTemperaturePointsOnMap(map, temperatures, markerImage);

        expect(map.getSource).toHaveBeenCalledWith('weather-points');
        expect(map.loadImage).toHaveBeenCalledWith(
          expect.stringContaining('temperature-location.webp'),
        );
        expect(map.addImage).toHaveBeenCalledWith(
          'weather-temperature-marker',
          image,
          { pixelRatio: 3 },
        );
        expect(map.addSource).toHaveBeenCalledWith('weather-points', {
          type: 'geojson',
          data: temperatures,
        });
        expect(map.addLayer.mock.calls.map(([layer]) => layer.id)).toEqual([
          'weather-points-broad-label',
          'weather-points-regional-label',
          'weather-points-park-label',
          'weather-points-local-label',
        ]);
        for (const [, beforeLayerId] of map.addLayer.mock.calls) {
          expect(beforeLayerId).toBe(parkLabelLayer?.id);
        }
        expect(map.addImage.mock.invocationCallOrder[0]).toBeLessThan(
          map.addSource.mock.invocationCallOrder[0],
        );
        expect(map.addSource.mock.invocationCallOrder[0]).toBeLessThan(
          map.addLayer.mock.invocationCallOrder[0],
        );
      },
    );

    it.each([
      { description: 'updates readings', collection: temperatures },
      {
        description: 'clears readings when no points remain',
        collection: {
          type: 'FeatureCollection',
          features: [],
        } satisfies TemperaturePointFeatureCollection,
      },
    ])(
      '$description without recreating the marker, source or layers',
      async ({ collection }) => {
        const { map } = createTemperatureMap();

        const setData = vi.fn();
        map.getSource.mockReturnValue({ setData });

        const markerImage = await loadTemperatureMarkerImage(map);

        displayTemperaturePointsOnMap(map, collection, markerImage);

        expect(setData).toHaveBeenCalledExactlyOnceWith(collection);
        expect(map.loadImage).not.toHaveBeenCalled();
        expect(map.addImage).not.toHaveBeenCalled();
        expect(map.addSource).not.toHaveBeenCalled();
        expect(map.addLayer).not.toHaveBeenCalled();
      },
    );
  });

  describe('failure test cases', () => {
    it('rejects an image-loading failure without adding incomplete markers', async () => {
      const { map } = createTemperatureMap();

      const error = new Error('Marker image unavailable');
      map.loadImage.mockRejectedValue(error);

      await expect(loadTemperatureMarkerImage(map)).rejects.toBe(error);

      expect(map.addImage).not.toHaveBeenCalled();
      expect(map.addSource).not.toHaveBeenCalled();
      expect(map.addLayer).not.toHaveBeenCalled();
    });

    it('throws a source update failure without adding replacement layers', () => {
      const { map } = createTemperatureMap();

      const error = new Error('Source update failed');
      map.getSource.mockReturnValue({
        setData: (): never => {
          throw error;
        },
      });

      expect(() => displayTemperaturePointsOnMap(map, temperatures)).toThrow(
        error,
      );

      expect(map.loadImage).not.toHaveBeenCalled();
      expect(map.addSource).not.toHaveBeenCalled();
      expect(map.addLayer).not.toHaveBeenCalled();
    });
  });
});
