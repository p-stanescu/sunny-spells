import { beforeEach, describe, expect, it, vi, type Mocked } from 'vitest';

import nationalParkBoundariesUrl from '../nationalParkBoundaries.json?url';
import { NATIONAL_PARK_LABEL_POINTS } from '../nationalParkLabelPoints.ts';
import {
  NATIONAL_PARK_BOUNDARY_FILL_LAYER,
  NATIONAL_PARK_BOUNDARY_LABEL_LAYER,
  NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER,
  NATIONAL_PARK_BOUNDARY_SOURCE_ID,
} from '../nationalParkBoundaryLayerConfiguration.ts';
import type { MapInstance } from '../types/nationalParkRenderingTypes.ts';
import { applyNationalParkBoundaries } from '../applyNationalParkBoundaries.ts';

describe('applyNationalParkBoundaries', () => {
  const map: Mocked<MapInstance> = {
    getSource: vi.fn(),
    addSource: vi.fn(),
    addLayer: vi.fn(),
  };

  beforeEach(() => vi.resetAllMocks());

  it('adds park boundaries and labels in drawing order', () => {
    applyNationalParkBoundaries(map);

    expect(map.addSource.mock.calls).toEqual([
      [
        NATIONAL_PARK_BOUNDARY_SOURCE_ID,
        { type: 'geojson', data: nationalParkBoundariesUrl },
      ],
      [
        'national-park-labels',
        { type: 'geojson', data: NATIONAL_PARK_LABEL_POINTS },
      ],
    ]);

    expect(map.addLayer.mock.calls).toEqual([
      [NATIONAL_PARK_BOUNDARY_FILL_LAYER],
      [NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER],
      [NATIONAL_PARK_BOUNDARY_LABEL_LAYER],
    ]);
  });

  it('skips setup when the boundary source already exists', () => {
    map.getSource.mockReturnValue({ id: NATIONAL_PARK_BOUNDARY_SOURCE_ID });

    applyNationalParkBoundaries(map);

    expect(map.getSource).toHaveBeenCalledWith(
      NATIONAL_PARK_BOUNDARY_SOURCE_ID,
    );
    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });

  it('stops setup and passes on the error if the source lookup fails', () => {
    const error = new Error('Map style unavailable');
    map.getSource.mockImplementation(() => {
      throw error;
    });

    expect(() => applyNationalParkBoundaries(map)).toThrow(error);
    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });
});
