import * as styles from './mapPage.css.ts';
import { useMapPageViewModel } from './composition/useMapPageViewModel.ts';

export function MapPage() {
  const mapPageViewModel = useMapPageViewModel();

  const { mapAriaLabel, mapContainerRef } = mapPageViewModel;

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
