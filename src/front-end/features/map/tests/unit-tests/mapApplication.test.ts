import { describe, expect, it, vi } from 'vitest';
import { failure, success } from '../../../../../result-utils/result.ts';
import { changeMapZoom } from '../../navigate-map/changeMapZoom.ts';
import { resetMapView } from '../../navigate-map/resetMapView.ts';

describe('changeMapZoom unit test cases', () => {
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
        const changeZoom = vi.fn(() => success(null));

        const result = changeMapZoom({
          direction,
          currentZoom,
          minimumZoom: 0,
          maximumZoom: 20,
          changeZoom,
        });
        expect(result).toEqual(success(null));
        expect(changeZoom).toHaveBeenCalledExactlyOnceWith(expectedZoom);
      },
    );
  });

  describe('failure test cases', () => {
    it('should return the camera failure when zooming fails', () => {
      const error = new Error('Camera unavailable');

      const result = changeMapZoom({
        direction: 'in',
        currentZoom: 8,
        minimumZoom: 0,
        maximumZoom: 20,
        changeZoom: () => failure(error),
      });
      expect(result.ok).toBe(false);
      if (result.ok) throw new Error('Expected failure');
      expect(result.error).toBe(error);
    });
  });
});

describe('resetMapView unit test cases', () => {
  describe('failure test cases', () => {
    it('should preserve the failure returned while restoring the overview', () => {
      const error = new Error('Overview unavailable');

      const result = resetMapView({ restoreOverview: () => failure(error) });
      expect(result.ok).toBe(false);
      if (result.ok) throw new Error('Expected failure');
      expect(result.error).toBe(error);
    });
  });
});
