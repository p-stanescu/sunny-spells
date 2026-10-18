import { useEffect } from 'react';
import { displayNationalParksOnMap } from '../adapters/map-libre/national-parks/displayNationalParksOnMap.ts';
import type { MapInstance } from '../adapters/map-libre/national-parks/types/nationalParkRenderingTypes.ts';

/** Displays park boundaries and names once the map and park data are available. */
export function useDisplayNationalParkBoundaries(
  initializedMap: MapInstance | null,
): void {
  useEffect(() => {
    if (initializedMap) {
      const displayResult = displayNationalParksOnMap(initializedMap);

      if (displayResult.ok === false) {
        throw displayResult.error;
      }
    }
  }, [initializedMap]);
}
