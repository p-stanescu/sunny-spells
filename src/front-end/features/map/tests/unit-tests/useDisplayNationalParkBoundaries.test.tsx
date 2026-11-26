import { renderHook } from '@testing-library/react';
import type { GeoJSONSource, Map } from 'maplibre-gl';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { createNationalParkBoundaryFeatureCollection } from '../../national-park-boundary/display-national-parks/createNationalParkBoundaryFeatureCollection.ts';
import { NATIONAL_PARK_LABEL_POINTS } from '../../national-park-boundary/nationalParkLabelPoints.ts';
import {
  NATIONAL_PARK_BOUNDARY_FILL_LAYER,
  NATIONAL_PARK_BOUNDARY_LABEL_LAYER,
  NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER,
  NATIONAL_PARK_BOUNDARY_SOURCE_ID,
} from '../../national-park-boundary/nationalParkBoundaryLayerConfiguration.ts';
import type { MapInstance } from '../../national-park-boundary/types/nationalParkRenderingTypes.ts';
import { useDisplayNationalParkBoundaries } from '../../national-park-boundary/useDisplayNationalParkBoundaries.ts';

describe('useDisplayNationalParkBoundaries', () => {
  const mockGetSource = vi.mocked(vi.fn<Map['getSource']>(), {
    partial: true,
  });

  const initializedMap = {
    getSource: mockGetSource,
    addSource: vi.fn<Map['addSource']>(),
    addLayer: vi.fn<Map['addLayer']>(),
  } satisfies MapInstance;

  beforeEach(() => {
    mockGetSource.mockReset();
    initializedMap.addSource.mockReset();
    initializedMap.addLayer.mockReset();
  });

  it('waits for map initialization before adding boundaries and labels', () => {
    const initialProps: { map: MapInstance | null } = { map: null };

    const { rerender } = renderHook(
      ({ map }) => useDisplayNationalParkBoundaries(map),
      { initialProps },
    );

    expect(mockGetSource).not.toHaveBeenCalled();
    expect(initializedMap.addSource).not.toHaveBeenCalled();
    expect(initializedMap.addLayer).not.toHaveBeenCalled();

    rerender({ map: initializedMap });

    const expectedBoundaryFeatureCollection =
      createNationalParkBoundaryFeatureCollection();

    expect(initializedMap.addSource).toHaveBeenCalledTimes(2);
    expect(initializedMap.addSource).toHaveBeenCalledWith(
      NATIONAL_PARK_BOUNDARY_SOURCE_ID,
      { type: 'geojson', data: expectedBoundaryFeatureCollection },
    );
    expect(initializedMap.addSource).toHaveBeenCalledWith(
      'national-park-labels',
      { type: 'geojson', data: NATIONAL_PARK_LABEL_POINTS },
    );
    expect(initializedMap.addLayer.mock.calls).toEqual([
      [NATIONAL_PARK_BOUNDARY_FILL_LAYER],
      [NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER],
      [NATIONAL_PARK_BOUNDARY_LABEL_LAYER],
    ]);
  });

  it('does not add duplicate sources or layers when boundaries already exist', () => {
    mockGetSource.mockReturnValue({
      id: NATIONAL_PARK_BOUNDARY_SOURCE_ID,
      type: 'geojson',
    } satisfies Pick<GeoJSONSource, 'id' | 'type'>);

    renderHook(() => useDisplayNationalParkBoundaries(initializedMap));

    expect(initializedMap.addSource).not.toHaveBeenCalled();
    expect(initializedMap.addLayer).not.toHaveBeenCalled();
  });

  it('propagates a map error without continuing layer setup', () => {
    const expectedMapError = new Error('Map style unavailable');

    mockGetSource.mockImplementation(() => {
      throw expectedMapError;
    });

    expect(() =>
      renderHook(() => useDisplayNationalParkBoundaries(initializedMap)),
    ).toThrow(expectedMapError);
    expect(initializedMap.addSource).not.toHaveBeenCalled();
    expect(initializedMap.addLayer).not.toHaveBeenCalled();
  });
});
