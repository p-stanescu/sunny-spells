import type { ReactElement } from 'react';

import {
  mountMap,
  unmountMap,
} from './map-lifecycle/adapters/map-libre/mapLibreMapLifecycleAdapter.ts';
import { useMapViewModel } from './map-lifecycle/view-models/useMapViewModel.ts';
import { applyNationalParkBoundary } from './national-park-boundary/applyNationalParkBoundary.ts';
import { useDisplayNationalParkBoundary } from './national-park-boundary/useDisplayNationalParkBoundary.ts';
import { useNorthYorkMoorsBoundary } from './national-park-boundary/useNorthYorkMoorsBoundary.ts';
import * as styles from './mapPage.css.ts';
import { applyTemperaturePoints } from './temperature-points/applyTemperaturePoints.ts';
import { useDisplayTemperaturePoints } from './temperature-points/useDisplayTemperaturePoints.ts';
import { useTemperatureData } from './temperature-points/useTemperatureData.ts';

const MAP_ARIA_LABEL = 'Interactive map of UK national parks';

/**
 * Renders the complete map presentation from the configured map view model.
 *
 * @returns A `ReactElement` containing the page and managed map element.
 */
export function MapPage(): ReactElement {
  const { loadedMap, mapContainerRef } = useMapViewModel(mountMap, unmountMap);

  const mapHasLoaded = loadedMap !== null;

  const boundaryQuery = useNorthYorkMoorsBoundary(mapHasLoaded);

  const {
    data: nationalParkBoundary,
    isError: boundaryIsError,
    isPending: boundaryIsPending,
    isSuccess: boundaryIsSuccess,
  } = boundaryQuery;

  useDisplayNationalParkBoundary(
    loadedMap,
    nationalParkBoundary,
    applyNationalParkBoundary,
  );

  let boundaryRequestHasSettled = boundaryIsSuccess;

  if (boundaryIsError) {
    boundaryRequestHasSettled = true;
  }

  const temperatureQuery = useTemperatureData(boundaryRequestHasSettled);

  const { data: temperatureData } = temperatureQuery;

  useDisplayTemperaturePoints(
    loadedMap,
    temperatureData,
    applyTemperaturePoints,
  );

  let boundaryIsLoading = false;

  if (mapHasLoaded) {
    boundaryIsLoading = boundaryIsPending;
  }

  const boundaryLoadingIsHidden = !boundaryIsLoading;

  const boundaryErrorIsHidden = !boundaryIsError;

  return (
    <main className={styles.page}>
      <div
        ref={mapContainerRef}
        className={styles.map}
        aria-label={MAP_ARIA_LABEL}
      />
      <div
        role="status"
        hidden={boundaryLoadingIsHidden}
        className={styles.boundaryStatus}
      >
        <span aria-hidden="true" className={styles.boundarySpinner} />
        <span>Loading national park boundaries…</span>
      </div>
      <p
        role="alert"
        hidden={boundaryErrorIsHidden}
        className={styles.boundaryError}
      >
        National park boundaries could not be loaded.
      </p>
    </main>
  );
}
