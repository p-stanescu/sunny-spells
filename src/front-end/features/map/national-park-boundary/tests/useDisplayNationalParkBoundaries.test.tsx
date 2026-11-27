import { renderHook } from '@testing-library/react';
import type { Map } from 'maplibre-gl';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { displayNationalParkBoundaries } from '../displayNationalParkBoundaries.ts';
import type { MapInstance } from '../types/nationalParkRenderingTypes.ts';
import { useDisplayNationalParkBoundaries } from '../useDisplayNationalParkBoundaries.ts';

vi.mock('../displayNationalParkBoundaries.ts', () => ({
  displayNationalParkBoundaries: vi.fn(),
}));

describe('useDisplayNationalParkBoundaries', () => {
  const mockDisplayNationalParkBoundaries = vi.mocked(
    displayNationalParkBoundaries,
  );

  const initializedMap = {
    getSource: vi.fn<Map['getSource']>(),
    addSource: vi.fn<Map['addSource']>(),
    addLayer: vi.fn<Map['addLayer']>(),
  } satisfies MapInstance;

  beforeEach(() => {
    mockDisplayNationalParkBoundaries.mockReset();
  });

  describe('success test cases', () => {
    it('waits until the map is initialized before displaying boundaries', () => {
      const { rerender } = renderHook<void, MapInstance | null>(
        useDisplayNationalParkBoundaries,
        { initialProps: null },
      );

      expect(mockDisplayNationalParkBoundaries).not.toHaveBeenCalled();

      rerender(initializedMap);

      expect(mockDisplayNationalParkBoundaries).toHaveBeenCalledExactlyOnceWith(
        initializedMap,
      );
    });

    it('displays boundaries when the map is already initialized', () => {
      renderHook(() => useDisplayNationalParkBoundaries(initializedMap));

      expect(mockDisplayNationalParkBoundaries).toHaveBeenCalledExactlyOnceWith(
        initializedMap,
      );
    });

    it('does not display boundaries again when the map is unchanged', () => {
      const { rerender } = renderHook(useDisplayNationalParkBoundaries, {
        initialProps: initializedMap,
      });

      rerender(initializedMap);

      expect(mockDisplayNationalParkBoundaries).toHaveBeenCalledExactlyOnceWith(
        initializedMap,
      );
    });

    it('displays boundaries on a replacement map', () => {
      const replacementMap = { ...initializedMap };

      const { rerender } = renderHook(useDisplayNationalParkBoundaries, {
        initialProps: initializedMap,
      });

      rerender(replacementMap);

      expect(mockDisplayNationalParkBoundaries).toHaveBeenCalledTimes(2);

      const actualReplacementMap =
        mockDisplayNationalParkBoundaries.mock.calls[1][0];

      expect(actualReplacementMap).toBe(replacementMap);
    });
  });

  describe('failure test cases', () => {
    it('propagates a failure from displaying the boundaries', () => {
      const expectedDisplayError = new Error('Unable to display boundaries');

      mockDisplayNationalParkBoundaries.mockImplementation(() => {
        throw expectedDisplayError;
      });

      expect(() =>
        renderHook(() => useDisplayNationalParkBoundaries(initializedMap)),
      ).toThrow(expectedDisplayError);
    });
  });
});
