import { createNationalParkBoundaryFeatureCollection } from './createNationalParkBoundaryFeatureCollection.ts';
import {
  NATIONAL_PARK_BOUNDARY_FILL_LAYER,
  NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER,
  NATIONAL_PARK_BOUNDARY_SOURCE_ID,
} from './nationalParkBoundaryLayerConfiguration.ts';
import type {
  NationalParkBoundary,
  NationalParkBoundaryMap,
  NationalParkBoundarySourceSpecification,
} from './nationalParkBoundaryTypes.ts';

/**
 * Applies one national-park boundary source, translucent fill, and solid
 * outline to a loaded map when they are not already present.
 *
 * @param map - The dependency-inverted map operations used by the boundary.
 * @param nationalParkBoundary - The park identity and polygon geometry.
 * @returns `void`; the source and layers are added once.
 */
export function applyNationalParkBoundary(
  map: NationalParkBoundaryMap,
  nationalParkBoundary: NationalParkBoundary,
): void {
  const existingBoundarySource = map.getSource(
    NATIONAL_PARK_BOUNDARY_SOURCE_ID,
  );

  const boundarySourceExists = Boolean(existingBoundarySource);

  if (boundarySourceExists) {
    return;
  }

  const boundaryFeatureCollection =
    createNationalParkBoundaryFeatureCollection(nationalParkBoundary);

  const boundarySourceSpecification: NationalParkBoundarySourceSpecification = {
    type: 'geojson',
    data: boundaryFeatureCollection,
  };

  map.addSource(NATIONAL_PARK_BOUNDARY_SOURCE_ID, boundarySourceSpecification);
  map.addLayer(NATIONAL_PARK_BOUNDARY_FILL_LAYER);
  map.addLayer(NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER);
}
