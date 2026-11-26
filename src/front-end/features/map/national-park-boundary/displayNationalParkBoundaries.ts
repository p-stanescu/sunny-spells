import { createNationalParkBoundaryFeatureCollection } from './create-national-parks-boundaries/createNationalParkBoundaryFeatureCollection.ts';
import { NATIONAL_PARK_LABEL_POINTS } from './nationalParkLabelPoints.ts';
import {
  NATIONAL_PARK_BOUNDARY_FILL_LAYER,
  NATIONAL_PARK_BOUNDARY_LABEL_LAYER,
  NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER,
  NATIONAL_PARK_BOUNDARY_SOURCE_ID,
} from './nationalParkBoundaryLayerConfiguration.ts';
import type { MapInstance } from './types/nationalParkRenderingTypes.ts';

export function displayNationalParkBoundaries(map: MapInstance): void {
  const boundarySourceIsMissing =
    map.getSource(NATIONAL_PARK_BOUNDARY_SOURCE_ID) === undefined;

  if (boundarySourceIsMissing === true) {
    const nationalParkBoundaryFeatureCollection =
      createNationalParkBoundaryFeatureCollection();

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
}
