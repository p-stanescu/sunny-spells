import * as styles from './mapPage.css.ts';
import { useMapPageViewModel } from './composition/useMapPageViewModel.ts';

/**
 * Renders the map page and attaches its view-model-owned ref and accessible
 * label to the MapLibre container.
 *
 * @returns A JSX element containing the map page presentation.
 */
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
