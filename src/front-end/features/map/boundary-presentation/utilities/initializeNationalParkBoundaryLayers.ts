import {
  NATIONAL_PARK_BOUNDARY_FILL_LAYER,
  NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER,
  NATIONAL_PARK_BOUNDARY_SOURCE_ID,
} from '../configuration/nationalParkBoundaryLayerConfiguration.ts';
import type { NationalParkBoundaryGeoJsonSourceSpecification } from '../types/nationalParkBoundaryGeoJsonTypes.ts';
import type { NationalParkBoundaryLayerMap } from '../types/nationalParkBoundaryPresentationTypes.ts';
import { createEmptyNationalParkBoundaryFeatureCollection } from './createEmptyNationalParkBoundaryFeatureCollection.ts';

/**
 * Registers the empty national-park boundary source and its fill and outline
 * layers when they have not already been added to the map.
 *
 * @param map - The `NationalParkBoundaryLayerMap` port used for registration.
 * @returns `void`; the supplied map is mutated only when the source is absent.
 */
export function initializeNationalParkBoundaryLayers(
  map: NationalParkBoundaryLayerMap,
): void {
  const existingBoundarySource = map.getSource(
    NATIONAL_PARK_BOUNDARY_SOURCE_ID,
  );

  const boundarySourceExists = Boolean(existingBoundarySource);

  if (boundarySourceExists) {
    return;
  }

  const emptyBoundaryFeatureCollection =
    createEmptyNationalParkBoundaryFeatureCollection();

  const boundarySourceSpecification: NationalParkBoundaryGeoJsonSourceSpecification =
    {
      type: 'geojson',
      data: emptyBoundaryFeatureCollection,
    };

  map.addSource(NATIONAL_PARK_BOUNDARY_SOURCE_ID, boundarySourceSpecification);
  map.addLayer(NATIONAL_PARK_BOUNDARY_FILL_LAYER);
  map.addLayer(NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER);
}
