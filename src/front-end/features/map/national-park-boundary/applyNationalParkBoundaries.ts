import {
  NATIONAL_PARK_BOUNDARY_FILL_LAYER,
  NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER,
  NATIONAL_PARK_BOUNDARY_SOURCE_ID,
} from './nationalParkBoundaryLayerConfiguration.ts';
import type {
  MapInstance,
  NationalParkBoundaryData,
} from './nationalParkBoundaryTypes.ts';

/**
 * Applies the national-park boundary source, translucent fill, and solid
 * outline to a loaded map when they are not already present.
 *
 * @param map - The single map instance, typed only with the source and layer
 * operations required by national-park boundaries.
 * @param nationalParkBoundaryData - Validated GeoJSON ready for the map.
 * @returns `void`; the source and layers are added once.
 */
export function applyNationalParkBoundaries(
  map: MapInstance,
  nationalParkBoundaryData: NationalParkBoundaryData,
): void {
  const existingNationalParkBoundaries = map.getSource(
    NATIONAL_PARK_BOUNDARY_SOURCE_ID,
  );

  if (existingNationalParkBoundaries) {
    return;
  }

  map.addSource(NATIONAL_PARK_BOUNDARY_SOURCE_ID, {
    type: 'geojson',
    data: nationalParkBoundaryData,
  });
  map.addLayer(NATIONAL_PARK_BOUNDARY_FILL_LAYER);
  map.addLayer(NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER);
}
