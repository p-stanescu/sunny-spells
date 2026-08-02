import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

import { applyNationalParkBoundaries } from './applyNationalParkBoundaries.ts';
import type {
  GetNationalParkBoundaries,
  MapInstance,
  NationalParkBoundaryData,
  NationalParkBoundaryFeature,
  NationalParkBoundaryLayerState,
  NationalParks,
} from './nationalParkBoundaryTypes.ts';

const BOUNDARY_STALE_TIME_IN_MILLISECONDS = 15 * 60 * 1000;

/**
 * Converts national parks from the backend into boundary data MapLibre can
 * display.
 *
 * @param nationalParks - The validated national parks returned by the backend.
 * @returns GeoJSON containing every available national-park boundary.
 */
function createNationalParkBoundaryData(
  nationalParks: NationalParks,
): NationalParkBoundaryData {
  const features: NationalParkBoundaryFeature[] = [];

  for (const nationalPark of Object.values(nationalParks)) {
    const { boundary, id, name } = nationalPark;

    if (boundary === undefined) {
      continue;
    }

    features.push({
      type: 'Feature',
      properties: {
        id,
        name,
      },
      geometry: boundary,
    });
  }

  return {
    type: 'FeatureCollection',
    features,
  };
}

/**
 * Retrieves national-park boundaries and applies them after the initialized
 * map and query data are both available.
 *
 * @param initializedMap - The initialized map, or `null`.
 * @param getNationalParkBoundaries - The query function that retrieves and
 * validates boundary data.
 * @returns Loading and error state needed by MapPage.
 */
export function useDisplayNationalParkBoundaries(
  initializedMap: MapInstance | null,
  getNationalParkBoundaries: GetNationalParkBoundaries,
): NationalParkBoundaryLayerState {
  const {
    data: nationalParks,
    isError,
    isLoading,
  } = useQuery({
    queryKey: ['national-park-boundaries'],
    queryFn: getNationalParkBoundaries,
    retry: false,
    staleTime: BOUNDARY_STALE_TIME_IN_MILLISECONDS,
  });

  useEffect(() => {
    if (initializedMap === null) return;

    if (nationalParks === undefined) return;

    const nationalParkBoundaryData =
      createNationalParkBoundaryData(nationalParks);

    if (nationalParkBoundaryData.features.length === 0) return;

    applyNationalParkBoundaries(initializedMap, nationalParkBoundaryData);
  }, [nationalParks, initializedMap]);

  return {
    isError,
    isLoading,
  };
}
