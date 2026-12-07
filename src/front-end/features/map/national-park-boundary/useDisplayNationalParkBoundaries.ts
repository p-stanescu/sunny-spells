import { useEffect } from 'react';
import { displayNationalParkBoundaries } from './displayNationalParkBoundaries.ts';
import type { MapInstance } from './types/nationalParkRenderingTypes.ts';

export function useDisplayNationalParkBoundaries(
  initializedMap: MapInstance | null,
): void {
  useEffect((): void => {
    if (initializedMap !== null) {
      displayNationalParkBoundaries(initializedMap);
    }
  }, [initializedMap]);
}
