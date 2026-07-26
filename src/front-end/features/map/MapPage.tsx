import type { FunctionComponent, ReactElement } from 'react';

import { mapLibreMapLifecycleAdapter } from './map-runtime/adapters/map-libre/mapLibreMapLifecycleAdapter.ts';
import type { MapViewModel } from './map-runtime/map-lifecycle/types/mapViewModelTypes.ts';
import { createUseMapViewModel } from './map-runtime/map-lifecycle/view-models/createUseMapViewModel.ts';
import * as styles from './mapPage.css.ts';

const MAP_ARIA_LABEL = 'Interactive map of UK national parks';

type MapPageDependencies = {
  useMapViewModel(): MapViewModel;
};

/**
 * Creates the single map presentation container from its view-model hook.
 *
 * @param dependencies - The hook that supplies the data required to render and
 * manage the map.
 * @returns A `FunctionComponent` containing the complete map presentation.
 */
export function createMapPage({
  useMapViewModel,
}: MapPageDependencies): FunctionComponent {
  /**
   * Renders the page and the element managed by the map view model.
   *
   * @returns A `ReactElement` containing the complete map presentation.
   */
  const MapPage = (): ReactElement => {
    const { mapContainerRef } = useMapViewModel();

    return (
      <main className={styles.page}>
        <div
          ref={mapContainerRef}
          className={styles.map}
          aria-label={MAP_ARIA_LABEL}
        />
      </main>
    );
  };

  return MapPage;
}

const useMapViewModel = createUseMapViewModel(mapLibreMapLifecycleAdapter);

export const MapPage = createMapPage({
  useMapViewModel,
});
