import { describe, expect, it, vi } from 'vitest';
import { displayNationalParksOnMap } from '../../adapters/map-libre/national-parks/displayNationalParksOnMap.ts';
import { displayTemperaturePointsOnMap } from '../../adapters/map-libre/temperatures/displayTemperaturePointsOnMap.ts';
import type { TemperaturePointSource } from '../../adapters/map-libre/temperatures/types/temperatureRenderingTypes.ts';

describe('map display adapters unit test cases', () => {
  describe('failure test cases', () => {
    it('should capture a park renderer exception without continuing layer setup', () => {
      const error = new Error('Map style unavailable');

      const map = {
        getSource: (): never => {
          throw error;
        },
        addSource: vi.fn(),
        addLayer: vi.fn(),
      };

      const result = displayNationalParksOnMap(map);
      expect(result.ok).toBe(false);
      if (result.ok) throw new Error('Expected failure');
      expect(result.error).toBe(error);
      expect(map.addSource).not.toHaveBeenCalled();
      expect(map.addLayer).not.toHaveBeenCalled();
    });

    it('should capture a temperature source update exception without adding replacement layers', async () => {
      const error = new Error('Source update failed');

      const map = {
        getSource: (): TemperaturePointSource => ({
          setData: (): never => {
            throw error;
          },
        }),
        addSource: vi.fn(),
        addLayer: vi.fn(),
        hasImage: vi.fn(),
        loadImage: vi.fn(),
        addImage: vi.fn(),
      };

      const temperaturePointFeatureCollection = {
        type: 'FeatureCollection' as const,
        features: [],
      };

      const result = await displayTemperaturePointsOnMap(
        map,
        temperaturePointFeatureCollection,
      );
      expect(result.ok).toBe(false);
      if (result.ok) throw new Error('Expected failure');
      expect(result.error).toBe(error);
      expect(map.addSource).not.toHaveBeenCalled();
      expect(map.addLayer).not.toHaveBeenCalled();
    });
  });
});
