import type { GeoJSONSource, Map } from 'maplibre-gl';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { createNationalParkBoundaryFeatureCollection } from '../create-national-parks-boundaries/createNationalParkBoundaryFeatureCollection.ts';
import { NATIONAL_PARK_LABEL_POINTS } from '../nationalParkLabelPoints.ts';
import {
  NATIONAL_PARK_BOUNDARY_FILL_LAYER,
  NATIONAL_PARK_BOUNDARY_LABEL_LAYER,
  NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER,
  NATIONAL_PARK_BOUNDARY_SOURCE_ID,
} from '../nationalParkBoundaryLayerConfiguration.ts';
import type { MapInstance } from '../types/nationalParkRenderingTypes.ts';
import { displayNationalParkBoundaries } from '../displayNationalParkBoundaries.ts';

describe('displayNationalParkBoundaries', () => {
  const mockGetSource = vi.mocked(vi.fn<Map['getSource']>(), {
    partial: true,
  });

  const initializedMap = {
    getSource: mockGetSource,
    addSource: vi.fn<Map['addSource']>(),
    addLayer: vi.fn<Map['addLayer']>(),
  } satisfies MapInstance;

  beforeEach(() => vi.resetAllMocks());

  it('adds the boundary and label sources and layers in display order', () => {
    displayNationalParkBoundaries(initializedMap);

    const expectedSources = [
      [
        NATIONAL_PARK_BOUNDARY_SOURCE_ID,
        {
          type: 'geojson',
          data: createNationalParkBoundaryFeatureCollection(),
        },
      ],
      [
        'national-park-labels',
        { type: 'geojson', data: NATIONAL_PARK_LABEL_POINTS },
      ],
    ] satisfies Parameters<Map['addSource']>[];

    const expectedLayers = [
      [NATIONAL_PARK_BOUNDARY_FILL_LAYER],
      [NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER],
      [NATIONAL_PARK_BOUNDARY_LABEL_LAYER],
    ] satisfies Parameters<Map['addLayer']>[];

    expect(initializedMap.addSource.mock.calls).toEqual(expectedSources);
    expect(initializedMap.addLayer.mock.calls).toEqual(expectedLayers);
  });

  it('does not add duplicate sources or layers when boundaries already exist', () => {
    mockGetSource.mockReturnValue({
      id: NATIONAL_PARK_BOUNDARY_SOURCE_ID,
      type: 'geojson',
    } satisfies Pick<GeoJSONSource, 'id' | 'type'>);

    displayNationalParkBoundaries(initializedMap);

    expect(initializedMap.addSource).not.toHaveBeenCalled();
    expect(initializedMap.addLayer).not.toHaveBeenCalled();
  });

  it('propagates a map error without continuing layer setup', () => {
    const expectedMapError = new Error('Map style unavailable');

    mockGetSource.mockImplementation(() => {
      throw expectedMapError;
    });

    expect(() => displayNationalParkBoundaries(initializedMap)).toThrow(
      expectedMapError,
    );
    expect(initializedMap.addSource).not.toHaveBeenCalled();
    expect(initializedMap.addLayer).not.toHaveBeenCalled();
  });
});
