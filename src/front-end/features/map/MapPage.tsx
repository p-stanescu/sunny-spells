import type { ReactElement } from 'react';

import { useWeatherDataCache } from '../../data-access/weather-data-cache/useWeatherDataCache.ts';
import {
  mountMap,
  unmountMap,
} from './map-lifecycle/adapters/map-libre/mapLibreMapLifecycleAdapter.ts';
import { useMapViewModel } from './map-lifecycle/view-models/useMapViewModel.ts';
import * as styles from './mapPage.css.ts';
import { useDisplayNationalParkBoundaries } from './national-park-boundary/useDisplayNationalParkBoundaries.ts';
import { useNationalParkBoundaryFeatureCollection } from './national-park-boundary/useNationalParkBoundaryFeatureCollection.ts';
import { useDisplayTemperaturePoints } from './temperature-points/useDisplayTemperaturePoints.ts';
import { useTemperaturePointFeatureCollection } from './temperature-points/useTemperaturePointFeatureCollection.ts';

const MAP_ARIA_LABEL = 'Interactive map of UK national parks';

/**
 * Renders the complete map presentation from the configured map view model.
 *
 * @returns A `ReactElement` containing the page and managed map element.
 */
export function MapPage(): ReactElement {
  /*
   Connects MapLibre to the React-owned map div, exposes the map after it
   initializes, and removes its resources when this page unmounts.
   */
  const { initializedMap, mapContainerRef } = useMapViewModel(
    mountMap,
    unmountMap,
  );

  const {
    data: weatherData,
    isError: weatherDataIsError,
    isLoading: weatherDataIsLoading,
  } = useWeatherDataCache();

  let nationalParks;

  if (weatherData !== undefined) {
    nationalParks = weatherData.nationalParks;
  }

  const nationalParkBoundaryFeatureCollection =
    useNationalParkBoundaryFeatureCollection(nationalParks);

  useDisplayNationalParkBoundaries(
    initializedMap,
    nationalParkBoundaryFeatureCollection,
  );

  const temperaturePointFeatureCollection =
    useTemperaturePointFeatureCollection(weatherData);

  useDisplayTemperaturePoints(
    initializedMap,
    temperaturePointFeatureCollection,
  );

  const boundaryLoadingIsHidden = !weatherDataIsLoading;

  const boundaryErrorIsHidden = !weatherDataIsError;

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
