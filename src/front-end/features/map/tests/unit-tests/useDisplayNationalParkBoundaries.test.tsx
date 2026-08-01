import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { NationalParkBoundary } from '../../national-park-boundary/nationalParkBoundaryTypes.ts';
import { useDisplayNationalParkBoundaries } from '../../national-park-boundary/useDisplayNationalParkBoundaries.ts';

const nationalParkBoundary: NationalParkBoundary = {
  id: 'north-york-moors',
  name: 'North York Moors',
  boundary: {
    type: 'Polygon',
    coordinates: [],
  },
};

const nationalParkBoundaries = [nationalParkBoundary];

describe('useDisplayNationalParkBoundaries', () => {
  it('does not display boundaries without a loaded map', () => {
    const displayNationalParkBoundaries = vi.fn();

    renderHook(() =>
      useDisplayNationalParkBoundaries(
        null,
        nationalParkBoundaries,
        displayNationalParkBoundaries,
      ),
    );

    expect(displayNationalParkBoundaries).not.toHaveBeenCalled();
  });

  it('does not display boundaries while their data is unavailable', () => {
    const displayNationalParkBoundaries = vi.fn();

    const loadedMap = {
      id: 'map',
    };

    renderHook(() =>
      useDisplayNationalParkBoundaries(
        loadedMap,
        undefined,
        displayNationalParkBoundaries,
      ),
    );

    expect(displayNationalParkBoundaries).not.toHaveBeenCalled();
  });

  it('does not display an empty boundary collection', () => {
    const displayNationalParkBoundaries = vi.fn();

    const loadedMap = {
      id: 'map',
    };

    renderHook(() =>
      useDisplayNationalParkBoundaries(
        loadedMap,
        [],
        displayNationalParkBoundaries,
      ),
    );

    expect(displayNationalParkBoundaries).not.toHaveBeenCalled();
  });

  it('displays boundaries after the map and boundary data are ready', () => {
    const displayNationalParkBoundaries = vi.fn();

    const loadedMap = {
      id: 'map',
    };

    renderHook(() =>
      useDisplayNationalParkBoundaries(
        loadedMap,
        nationalParkBoundaries,
        displayNationalParkBoundaries,
      ),
    );

    expect(displayNationalParkBoundaries).toHaveBeenCalledOnce();
    expect(displayNationalParkBoundaries).toHaveBeenCalledWith(
      loadedMap,
      nationalParkBoundaries,
    );
  });
});
