import { useMapPageViewModel } from './composition/useMapPageViewModel.ts';
import * as styles from './mapPage.css.ts';

/**
 * Renders the map page and attaches its view-model-owned ref and accessible
 * label to the MapLibre container.
 *
 * @returns A JSX element containing the map page presentation.
 */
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
