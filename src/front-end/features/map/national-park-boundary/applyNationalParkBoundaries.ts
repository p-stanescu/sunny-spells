import { NATIONAL_PARK_LABEL_POINTS } from './nationalParkLabelPoints.ts';
import {
  NATIONAL_PARK_BOUNDARY_FILL_LAYER,
  NATIONAL_PARK_BOUNDARY_LABEL_LAYER,
  NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER,
  NATIONAL_PARK_BOUNDARY_SOURCE_ID,
} from './nationalParkBoundaryLayerConfiguration.ts';
import type {
  MapInstance,
  NationalParkBoundaryFeatureCollection,
} from './nationalParkBoundaryTypes.ts';

/**
 * Applies the national-park boundary source, translucent fill, and solid
 * outline to a loaded map when they are not already present.
 *
 * @param map - The single map instance, typed only with the source and layer
 * operations required by national-park boundaries.
 * @param nationalParkBoundaryFeatureCollection - Validated GeoJSON ready for
 * the map.
 * @returns `void`; the source and layers are added once.
 */
export function applyNationalParkBoundaries(
  map: MapInstance,
  nationalParkBoundaryFeatureCollection: NationalParkBoundaryFeatureCollection,
): void {
  const existingNationalParkBoundaries = map.getSource(
    NATIONAL_PARK_BOUNDARY_SOURCE_ID,
  );

  if (existingNationalParkBoundaries) {
    return;
  }

  map.addSource(NATIONAL_PARK_BOUNDARY_SOURCE_ID, {
    type: 'geojson',
    data: nationalParkBoundaryFeatureCollection,
  });
  map.addLayer(NATIONAL_PARK_BOUNDARY_FILL_LAYER);
  map.addLayer(NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER);
  map.addSource('national-park-labels', {
    type: 'geojson',
    data: NATIONAL_PARK_LABEL_POINTS,
  });
  map.addLayer(NATIONAL_PARK_BOUNDARY_LABEL_LAYER);
}
