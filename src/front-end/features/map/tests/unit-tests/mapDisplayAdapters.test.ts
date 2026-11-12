import { describe, expect, it, vi } from 'vitest';
import { displayNationalParksOnMap } from '../../adapters/national-parks/displayNationalParksOnMap.ts';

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

      const result = displayNationalParksOnMap(map, {
        type: 'FeatureCollection',
        features: [],
      });
      expect(result.ok).toBe(false);
      if (result.ok) throw new Error('Expected failure');
      expect(result.error).toBe(error);
      expect(map.addSource).not.toHaveBeenCalled();
      expect(map.addLayer).not.toHaveBeenCalled();
    });
  });
});
