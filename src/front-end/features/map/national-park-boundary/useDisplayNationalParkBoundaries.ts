import { useEffect } from 'react';
import { createNationalParkBoundaryFeatureCollection } from './display-national-parks/createNationalParkBoundaryFeatureCollection.ts';
import type { NationalParkDisplay } from './types/nationalParkDisplayTypes.ts';

/** Displays park boundaries and names once the map is ready. */
export function useDisplayNationalParkBoundaries(
  initializedMap: NationalParkDisplay | null,
): void {
  useEffect((): void => {
    if (initializedMap === null) {
      return;
    }

    const boundaries = createNationalParkBoundaryFeatureCollection();

    const result = initializedMap.displayNationalParks(boundaries);

    if (result.ok === false) {
      throw result.error;
    }
  }, [initializedMap]);
}
