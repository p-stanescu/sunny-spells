import type { ReactElement } from 'react';
import * as styles from './mapPage.css.ts';
import { useMapPageViewModel } from './presentation/hooks/useMapPageViewModel.ts';

const MAP_ARIA_LABEL = 'Interactive map of UK national parks';

export function MapPage(): ReactElement {
  const mapContainerRef = useMapPageViewModel();

  const mapPage = (
    <main className={styles.page}>
      <div
        ref={mapContainerRef}
        className={styles.map}
        aria-label={MAP_ARIA_LABEL}
      />
    </main>
  );

  return mapPage;
}
