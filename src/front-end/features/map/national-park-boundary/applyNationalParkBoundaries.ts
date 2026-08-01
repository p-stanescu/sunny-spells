import { createNationalParkBoundaryFeatureCollection } from './createNationalParkBoundaryFeatureCollection.ts';
import {
  NATIONAL_PARK_BOUNDARY_FILL_LAYER,
  NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER,
  NATIONAL_PARK_BOUNDARY_SOURCE_ID,
} from './nationalParkBoundaryLayerConfiguration.ts';
import type {
  NationalParkBoundaries,
  NationalParkBoundaryMapOperations,
  NationalParkBoundarySourceSpecification,
} from './nationalParkBoundaryTypes.ts';

/**
 * Applies the national-park boundary source, translucent fill, and solid
 * outline to a loaded map when they are not already present.
 *
 * @param map - The single map instance, typed only with the source and layer
 * operations required by national-park boundaries.
 * @param nationalParkBoundaries - Every park identity and polygon geometry.
 * @returns `void`; the source and layers are added once.
 */
export function applyNationalParkBoundaries(
  map: NationalParkBoundaryMapOperations,
  nationalParkBoundaries: NationalParkBoundaries,
): void {
  const existingBoundarySource = map.getSource(
    NATIONAL_PARK_BOUNDARY_SOURCE_ID,
  );

  const boundarySourceExists = Boolean(existingBoundarySource);

  if (boundarySourceExists) {
    return;
  }

  const boundaryFeatureCollection = createNationalParkBoundaryFeatureCollection(
    nationalParkBoundaries,
  );

  const boundarySourceSpecification: NationalParkBoundarySourceSpecification = {
    type: 'geojson',
    data: boundaryFeatureCollection,
  };

  map.addSource(NATIONAL_PARK_BOUNDARY_SOURCE_ID, boundarySourceSpecification);
  map.addLayer(NATIONAL_PARK_BOUNDARY_FILL_LAYER);
  map.addLayer(NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER);
}
