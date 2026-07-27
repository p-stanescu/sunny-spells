import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { NationalParkBoundary } from '../../national-park-boundary/nationalParkBoundaryTypes.ts';
import { useDisplayNationalParkBoundary } from '../../national-park-boundary/useDisplayNationalParkBoundary.ts';

const nationalParkBoundary: NationalParkBoundary = {
  id: 'north-york-moors',
  name: 'North York Moors',
  boundary: {
    type: 'Polygon',
    coordinates: [],
  },
};

describe('useDisplayNationalParkBoundary', () => {
  it('does not display a boundary without a loaded map', () => {
    const displayNationalParkBoundary = vi.fn();

    renderHook(() =>
      useDisplayNationalParkBoundary(
        null,
        nationalParkBoundary,
        displayNationalParkBoundary,
      ),
    );

    expect(displayNationalParkBoundary).not.toHaveBeenCalled();
  });

  it('does not display a boundary while its data is unavailable', () => {
    const displayNationalParkBoundary = vi.fn();

    const loadedMap = {
      id: 'map',
    };

    renderHook(() =>
      useDisplayNationalParkBoundary(
        loadedMap,
        undefined,
        displayNationalParkBoundary,
      ),
    );

    expect(displayNationalParkBoundary).not.toHaveBeenCalled();
  });

  it('does not display a boundary when the park has no boundary data', () => {
    const displayNationalParkBoundary = vi.fn();

    const loadedMap = {
      id: 'map',
    };

    renderHook(() =>
      useDisplayNationalParkBoundary(
        loadedMap,
        null,
        displayNationalParkBoundary,
      ),
    );

    expect(displayNationalParkBoundary).not.toHaveBeenCalled();
  });

  it('displays the boundary after the map and boundary data are ready', () => {
    const displayNationalParkBoundary = vi.fn();

    const loadedMap = {
      id: 'map',
    };

    renderHook(() =>
      useDisplayNationalParkBoundary(
        loadedMap,
        nationalParkBoundary,
        displayNationalParkBoundary,
      ),
    );

    expect(displayNationalParkBoundary).toHaveBeenCalledOnce();
    expect(displayNationalParkBoundary).toHaveBeenCalledWith(
      loadedMap,
      nationalParkBoundary,
    );
  });
});
