import * as styles from './mapPage.css.ts';
import { useMapPageViewModel } from './composition/useMapPageViewModel.ts';

export function MapPage() {
  const { mapAriaLabel, mapContainerRef } = useMapPageViewModel();

  return (
    <main className={styles.page}>
      <div
        ref={mapContainerRef}
        className={styles.map}
        aria-label={mapAriaLabel}
      />
    </main>
  );
}
