import type { ReactElement } from 'react';

import {
  mountMap,
  unmountMap,
} from './map-runtime/adapters/map-libre/mapLibreMapLifecycleAdapter.ts';
import { useMapViewModel } from './map-runtime/map-lifecycle/view-models/useMapViewModel.ts';
import * as styles from './mapPage.css.ts';

const MAP_ARIA_LABEL = 'Interactive map of UK national parks';

/**
 * Renders the complete map presentation from the configured map view model.
 *
 * @returns A `ReactElement` containing the page and managed map element.
 */
export function MapPage(): ReactElement {
  const { mapContainerRef } = useMapViewModel(mountMap, unmountMap);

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
