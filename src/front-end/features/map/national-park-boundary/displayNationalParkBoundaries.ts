// The original ONS data remains the reference for precise park boundaries.
// https://www.data.gov.uk/dataset/e3f4695b-ad37-4e1c-8471-757e0709dbdf
// https://www.data.gov.uk/dataset/6c0403ff-83ff-4f45-90c6-fa166a4c8f0f
import nationalParkBoundariesUrl from './nationalParkBoundaries.json?url';
import {
  NATIONAL_PARK_BOUNDARY_FILL_LAYER,
  NATIONAL_PARK_BOUNDARY_LABEL_LAYER,
  NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER,
  NATIONAL_PARK_BOUNDARY_SOURCE_ID,
} from './nationalParkBoundaryLayerConfiguration.ts';
import { NATIONAL_PARK_LABEL_POINTS } from './nationalParkLabelPoints.ts';
import type { MapInstance } from './types/nationalParkRenderingTypes.ts';

export function displayNationalParkBoundaries(map: MapInstance): void {
  const boundarySourceIsMissing =
    map.getSource(NATIONAL_PARK_BOUNDARY_SOURCE_ID) === undefined;

  if (boundarySourceIsMissing === true) {
    map.addSource(NATIONAL_PARK_BOUNDARY_SOURCE_ID, {
      type: 'geojson',
      data: nationalParkBoundariesUrl,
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
