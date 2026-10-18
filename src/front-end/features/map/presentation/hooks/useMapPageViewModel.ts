import { useMapViewModel } from './useMapViewModel.ts';
import { useDisplayNationalParkBoundaries } from '../../national-park-boundary/useDisplayNationalParkBoundaries.ts';
import { useDisplayTemperaturePoints } from '../../temperature-points/useDisplayTemperaturePoints.ts';

import type { MapContainerReference } from '../types/mapViewModelTypes.ts';

/** Wires the existing query and renderer to the screen lifecycle. */
export function useMapPageViewModel(): MapContainerReference {
  /*
  Connects MapLibre to the React-owned map div, exposes the map after it
  initializes, and removes its resources when this page unmounts.
  */
  const { initializedMap, mapContainerRef } = useMapViewModel();

  useDisplayNationalParkBoundaries(initializedMap);

  useDisplayTemperaturePoints(initializedMap);

  return mapContainerRef;
}
