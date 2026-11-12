import { describe, expect, it, vi } from 'vitest';
import { displayTemperaturePointsOnMap } from '../../adapters/temperatures/displayTemperaturePointsOnMap.ts';
import type { TemperaturePointFeatureCollection } from '../../temperature-points/display-temperatures/types/temperatureTypes.ts';
import { createTemperatureMap } from './fixtures/createTemperatureMap.ts';

import { temperatures } from './fixtures/temperaturePoints.ts';

describe('displayTemperaturePointsOnMap', () => {
  describe('success test cases', () => {
    it.each([undefined, { id: 'national-park-boundaries-label' }])(
      'adds the source and layers, preserving park label priority when the layer is %j',
      async (parkLabelLayer) => {
        const { map } = createTemperatureMap();
        map.getLayer.mockReturnValue(parkLabelLayer);

        const result = await displayTemperaturePointsOnMap(map, temperatures);

        expect(result).toEqual({ ok: true, value: null });
        expect(map.getSource).toHaveBeenCalledWith('weather-points');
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

        const result = await displayTemperaturePointsOnMap(map, collection);

        expect(result).toEqual({ ok: true, value: null });

        expect(setData).toHaveBeenCalledExactlyOnceWith(collection);
        expect(map.addSource).not.toHaveBeenCalled();
        expect(map.addLayer).not.toHaveBeenCalled();
      },
    );
  });

  describe('failure test cases', () => {
    it('returns a failed result for a source update exception without adding replacement layers', async () => {
      const { map } = createTemperatureMap();

      const error = new Error('Source update failed');
      map.getSource.mockReturnValue({
        setData: (): never => {
          throw error;
        },
      });

      const result = await displayTemperaturePointsOnMap(map, temperatures);

      expect(result).toEqual({ ok: false, error });

      expect(map.addSource).not.toHaveBeenCalled();
      expect(map.addLayer).not.toHaveBeenCalled();
    });
    it('waits for the source update and returns its asynchronous failure', async () => {
      const { map } = createTemperatureMap();

      const error = new Error('Worker rejected source update');
      map.getSource.mockReturnValue({
        setData: vi.fn().mockRejectedValue(error),
      });

      const result = await displayTemperaturePointsOnMap(map, temperatures);

      expect(result).toEqual({ ok: false, error });
      expect(map.addSource).not.toHaveBeenCalled();
      expect(map.addLayer).not.toHaveBeenCalled();
    });
  });
});
