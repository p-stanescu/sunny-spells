import { useEffect } from 'react';
import { createNationalParkBoundaryFeatureCollection } from './create-national-parks-boundaries/createNationalParkBoundaryFeatureCollection.ts';
import { NATIONAL_PARK_LABEL_POINTS } from './nationalParkLabelPoints.ts';
import {
  NATIONAL_PARK_BOUNDARY_FILL_LAYER,
  NATIONAL_PARK_BOUNDARY_LABEL_LAYER,
  NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER,
  NATIONAL_PARK_BOUNDARY_SOURCE_ID,
} from './nationalParkBoundaryLayerConfiguration.ts';
import type { MapInstance } from './types/nationalParkRenderingTypes.ts';

/** Displays park boundaries and names once the map is ready. */
export function useDisplayNationalParkBoundaries(
  initializedMap: MapInstance | null,
): void {
  useEffect((): void => {
    const shouldDisplayNationalParkBoundaries =
      initializedMap !== null &&
      initializedMap.getSource(NATIONAL_PARK_BOUNDARY_SOURCE_ID) === undefined;

    if (shouldDisplayNationalParkBoundaries === true) {
      const nationalParkBoundaryFeatureCollection =
        createNationalParkBoundaryFeatureCollection();

      initializedMap.addSource(NATIONAL_PARK_BOUNDARY_SOURCE_ID, {
        type: 'geojson',
        data: nationalParkBoundaryFeatureCollection,
      });
      initializedMap.addLayer(NATIONAL_PARK_BOUNDARY_FILL_LAYER);
      initializedMap.addLayer(NATIONAL_PARK_BOUNDARY_OUTLINE_LAYER);
      initializedMap.addSource('national-park-labels', {
        type: 'geojson',
        data: NATIONAL_PARK_LABEL_POINTS,
      });
      initializedMap.addLayer(NATIONAL_PARK_BOUNDARY_LABEL_LAYER);
    }
  }, [initializedMap]);
}
