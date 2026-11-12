import { useEffect } from 'react';
import { createNationalParkBoundaryFeatureCollection } from './display-national-parks/createNationalParkBoundaryFeatureCollection.ts';
import type { NationalParkDisplay } from './types/nationalParkDisplayTypes.ts';

function displayNationalParkBoundaries(map: NationalParkDisplay): void {
  const boundaries = createNationalParkBoundaryFeatureCollection();

  const displayResult = map.displayNationalParks(boundaries);

  if (displayResult.ok === false) {
    throw displayResult.error;
  }
}

/** Displays park boundaries and names once the map is ready. */
export function useDisplayNationalParkBoundaries(
  initializedMap: NationalParkDisplay | null,
): void {
  useEffect((): void => {
    if (initializedMap !== null) {
      displayNationalParkBoundaries(initializedMap);
    }
  }, [initializedMap]);
}
