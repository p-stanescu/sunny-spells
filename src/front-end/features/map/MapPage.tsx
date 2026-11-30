import type { ReactElement } from 'react';
import * as styles from './mapPage.css.ts';
import { useMapViewModel } from './useMapViewModel.ts';

export function MapPage(): ReactElement {
  const { status, mapContainerRef } = useMapViewModel();

  return (
    <main className={styles.mapPage}>
      <div
        ref={mapContainerRef}
        className={styles.mapPage}
        aria-label="Interactive map of UK national parks"
        aria-busy={status === 'loading'}
      />
    </main>
  );
}
