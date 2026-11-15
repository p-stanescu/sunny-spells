import { createNationalParkBoundaryFeatureCollection } from './display-national-parks/createNationalParkBoundaryFeatureCollection.ts';
import { NATIONAL_PARK_LABEL_POINTS } from './nationalParkLabelPoints.ts';
import {
  NATIONAL_PARK_BOUNDARY_FILL_LAYER,
  NATIONAL_PARK_BOUNDARY_LABEL_LAYER,
  NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER,
  NATIONAL_PARK_BOUNDARY_SOURCE_ID,
} from './nationalParkBoundaryLayerConfiguration.ts';
import type { MapInstance } from './types/nationalParkRenderingTypes.ts';

/** Applies park boundaries and labels to the supplied map. */
export function displayNationalParksOnMap(map: MapInstance): void {
  const nationalParkBoundarySourceIsMissing =
    map.getSource(NATIONAL_PARK_BOUNDARY_SOURCE_ID) === undefined;

  if (nationalParkBoundarySourceIsMissing === true) {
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
