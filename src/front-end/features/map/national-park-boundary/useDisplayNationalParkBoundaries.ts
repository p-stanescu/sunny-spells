import { useEffect } from 'react';
import { createNationalParkBoundaryFeatureCollection } from './display-national-parks/createNationalParkBoundaryFeatureCollection.ts';
import { displayNationalParksOnMap } from '../adapters/national-parks/displayNationalParksOnMap.ts';
import type { MapInstance } from '../adapters/national-parks/types/nationalParkRenderingTypes.ts';
import type { NationalParkDisplayResult } from './types/nationalParkDisplayTypes.ts';

/** Displays park boundaries and names once the map is ready. */
export function useDisplayNationalParkBoundaries(
  initializedMap: MapInstance | null,
): void {
  useEffect((): void => {
    let result: NationalParkDisplayResult | undefined;

    if (initializedMap !== null) {
      result = displayNationalParksOnMap(
        initializedMap,
        createNationalParkBoundaryFeatureCollection(),
      );
    }

    if (result?.ok === false) {
      throw result.error;
    }
  }, [initializedMap]);
}
