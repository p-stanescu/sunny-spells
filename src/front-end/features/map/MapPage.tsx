import type { ReactElement } from 'react';
import './mapControls.css.ts';
import * as styles from './mapPage.css.ts';
import { useMapViewModel } from './useMapViewModel.ts';

export function MapPage(): ReactElement {
  const { status, mapContainerRef } = useMapViewModel();

  return (
    <main className={styles.mapPage}>
      <div
        id="park-map"
        ref={mapContainerRef}
        aria-label="Interactive map of UK national parks"
        aria-busy={status === 'loading'}
      />
    </main>
  );
}
