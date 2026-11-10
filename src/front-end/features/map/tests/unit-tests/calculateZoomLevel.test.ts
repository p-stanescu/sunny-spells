import { describe, expect, it } from 'vitest';
import { calculateZoomLevel } from '../../adapters/map-libre/navigation/calculateZoomLevel.ts';

describe('calculateZoomLevel unit test cases', () => {
  describe('success test cases', () => {
    it.each([
      ['in', 8, 9],
      ['out', 8, 7],
      ['in', 20, 21],
      ['out', 0, -1],
      ['in', 19.5, 20.5],
    ] as const)(
      'should calculate one zoom step %s from %s to %s',
      (direction, currentZoom, expectedZoom) => {
        const zoomLevel = calculateZoomLevel({
          direction,
          currentZoom,
        });
        expect(zoomLevel).toBe(expectedZoom);
      },
    );
  });
});
