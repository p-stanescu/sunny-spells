import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { displayNationalParkBoundaries } from '../displayNationalParkBoundaries.ts';
import type { MapInstance } from '../types/nationalParkRenderingTypes.ts';
import { useDisplayNationalParkBoundaries } from '../useDisplayNationalParkBoundaries.ts';

vi.mock('../displayNationalParkBoundaries.ts', () => ({
  displayNationalParkBoundaries: vi.fn(),
}));

describe('useDisplayNationalParkBoundaries', () => {
  const displayBoundaries = vi.mocked(displayNationalParkBoundaries);
  const initializedMap: MapInstance = {
    getSource: vi.fn(),
    addSource: vi.fn(),
    addLayer: vi.fn(),
  };

  beforeEach(() => {
    displayBoundaries.mockReset();
  });

  describe('success test cases', () => {
    it('waits until the map is initialized before displaying boundaries', () => {
      const { rerender } = renderHook<void, MapInstance | null>(
        useDisplayNationalParkBoundaries,
        { initialProps: null },
      );

      expect(displayBoundaries).not.toHaveBeenCalled();

      rerender(initializedMap);

      expect(displayBoundaries).toHaveBeenCalledExactlyOnceWith(initializedMap);
    });

    it('displays boundaries once when the initialized map stays the same', () => {
      const { rerender } = renderHook(useDisplayNationalParkBoundaries, {
        initialProps: initializedMap,
      });

      expect(displayBoundaries).toHaveBeenCalledExactlyOnceWith(initializedMap);

      rerender(initializedMap);

      expect(displayBoundaries).toHaveBeenCalledTimes(1);
    });

    it('displays boundaries on a replacement map', () => {
      const replacementMap = { ...initializedMap };

      const { rerender } = renderHook(useDisplayNationalParkBoundaries, {
        initialProps: initializedMap,
      });

      rerender(replacementMap);

      expect(displayBoundaries).toHaveBeenCalledTimes(2);
      expect(displayBoundaries.mock.calls[1][0]).toBe(replacementMap);
    });
  });

  describe('failure test cases', () => {
    it('propagates a failure from displaying the boundaries', () => {
      const expectedDisplayError = new Error('Unable to display boundaries');

      displayBoundaries.mockImplementation(() => {
        throw expectedDisplayError;
      });

      expect(() =>
        renderHook(() => useDisplayNationalParkBoundaries(initializedMap)),
      ).toThrow(expectedDisplayError);
    });
  });
});
