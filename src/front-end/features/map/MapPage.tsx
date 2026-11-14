import type { ReactElement } from 'react';
import * as styles from './mapPage.css.ts';
import { useMapViewModel } from './presentation/hooks/useMapViewModel.ts';

export function MapPage(): ReactElement {
  const { status, mapContainerRef } = useMapViewModel();

  return (
    <main className={styles.page}>
      <div
        ref={mapContainerRef}
        className={styles.map}
        aria-label="Interactive map of UK national parks"
        aria-busy={status === 'loading'}
      />
    </main>
  );
}
