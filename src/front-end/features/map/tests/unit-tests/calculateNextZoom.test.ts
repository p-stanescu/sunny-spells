import { describe, expect, it } from 'vitest';
import { calculateNextZoom } from '../../adapters/map-libre/navigation/calculateNextZoom.ts';

describe('calculateNextZoom unit test cases', () => {
  describe('success test cases', () => {
    it.each([
      ['in', 8, 9],
      ['out', 8, 7],
      ['in', 20, 20],
      ['out', 0, 0],
      ['in', 19.5, 20],
    ] as const)(
      'should zoom %s from %s to %s within supported limits',
      (direction, currentZoom, expectedZoom) => {
        const nextZoom = calculateNextZoom({
          direction,
          currentZoom,
          minimumZoom: 0,
          maximumZoom: 20,
        });
        expect(nextZoom).toBe(expectedZoom);
      },
    );
  });
});
