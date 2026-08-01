import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { NationalParkBoundary } from '../../national-park-boundary/nationalParkBoundaryTypes.ts';

const { applyNationalParkBoundaries } = vi.hoisted(() => ({
  applyNationalParkBoundaries: vi.fn(),
}));

vi.mock('../../national-park-boundary/applyNationalParkBoundaries.ts', () => ({
  applyNationalParkBoundaries,
}));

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

const initializedMap = {
  getSource: vi.fn(),
  addSource: vi.fn(),
  addLayer: vi.fn(),
};

describe('useDisplayNationalParkBoundaries', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not display boundaries without an initialized map', () => {
    renderHook(() =>
      useDisplayNationalParkBoundaries(null, nationalParkBoundaries),
    );

    expect(applyNationalParkBoundaries).not.toHaveBeenCalled();
  });

  it('does not display boundaries while their data is unavailable', () => {
    renderHook(() =>
      useDisplayNationalParkBoundaries(initializedMap, undefined),
    );

    expect(applyNationalParkBoundaries).not.toHaveBeenCalled();
  });

  it('does not display an empty boundary collection', () => {
    renderHook(() => useDisplayNationalParkBoundaries(initializedMap, []));

    expect(applyNationalParkBoundaries).not.toHaveBeenCalled();
  });

  it('displays boundaries after the map and boundary data are ready', () => {
    renderHook(() =>
      useDisplayNationalParkBoundaries(initializedMap, nationalParkBoundaries),
    );

    expect(applyNationalParkBoundaries).toHaveBeenCalledOnce();
    expect(applyNationalParkBoundaries).toHaveBeenCalledWith(
      initializedMap,
      nationalParkBoundaries,
    );
  });
});
