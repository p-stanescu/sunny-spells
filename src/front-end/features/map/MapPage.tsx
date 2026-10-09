import type { ReactElement } from 'react';

import { useWeatherDataCache } from '../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import {
  mountMap,
  unmountMap,
} from './map-lifecycle/adapters/map-libre/mapLibreMapLifecycleAdapter.ts';
import { useMapViewModel } from './map-lifecycle/view-models/useMapViewModel.ts';
import * as styles from './mapPage.css.ts';
import { createNationalParkBoundaryFeatureCollection } from './national-park-boundary/createNationalParkBoundaryFeatureCollection.ts';
import { nationalParkBoundariesConfiguration } from './national-park-boundary/nationalParkBoundariesConfiguration.ts';
import { useDisplayNationalParkBoundaries } from './national-park-boundary/useDisplayNationalParkBoundaries.ts';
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

  const nationalParkBoundaryFeatureCollection =
    createNationalParkBoundaryFeatureCollection(
      nationalParkBoundariesConfiguration,
    );

  useDisplayNationalParkBoundaries(
    initializedMap,
    nationalParkBoundaryFeatureCollection,
  );

  const { data: weatherData } = useWeatherDataCache();

  const temperaturePointFeatureCollection =
    useTemperaturePointFeatureCollection(weatherData);

  useDisplayTemperaturePoints(
    initializedMap,
    temperaturePointFeatureCollection,
  );

  return (
    <main className={styles.page}>
      <div
        ref={mapContainerRef}
        className={styles.map}
        aria-label={MAP_ARIA_LABEL}
      />
    </main>
  );
}
