import { failure, success } from '../../../../../result-utils/result.ts';
import type { NationalParkBoundaryFeatureCollection } from '../../national-park-boundary/display-national-parks/types/nationalParkTypes.ts';
import type { NationalParkDisplayResult } from '../../national-park-boundary/types/nationalParkDisplayTypes.ts';
import { NATIONAL_PARK_LABEL_POINTS } from './nationalParkLabelPoints.ts';
import {
  NATIONAL_PARK_BOUNDARY_FILL_LAYER,
  NATIONAL_PARK_BOUNDARY_LABEL_LAYER,
  NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER,
  NATIONAL_PARK_BOUNDARY_SOURCE_ID,
} from './nationalParkBoundaryLayerConfiguration.ts';
import type { MapInstance } from './types/nationalParkRenderingTypes.ts';

/** Applies park boundaries and labels to the supplied map. */
export function displayNationalParksOnMap(
  map: MapInstance,
  nationalParkBoundaryFeatureCollection: NationalParkBoundaryFeatureCollection,
): NationalParkDisplayResult {
  try {
    const existingNationalParkBoundaries = map.getSource(
      NATIONAL_PARK_BOUNDARY_SOURCE_ID,
    );

    const nationalParkBoundariesNeedAdding =
      existingNationalParkBoundaries === undefined;

    if (nationalParkBoundariesNeedAdding === true) {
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

      return success(nationalParkBoundaryFeatureCollection);
    } else {
      return success(null);
    }
  } catch (error: unknown) {
    const nationalParkDisplayFailure = failure(error);

    return nationalParkDisplayFailure;
  }
}
