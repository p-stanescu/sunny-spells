import type { MapContainerReference } from '../map-lifecycle/types/mapViewModelTypes.ts';
import * as styles from './mapView.css.ts';

export type MapViewProperties = {
  mapContainerRef: MapContainerReference;
};

const MAP_ARIA_LABEL = 'Interactive map of UK national parks';

/**
 * Renders the presentation-only DOM element into which the map implementation
 * draws its canvas and controls.
 *
 * @param properties - The ref for the map container.
 * @returns A JSX map-container element without model or infrastructure logic.
 */
export function MapView({ mapContainerRef }: MapViewProperties) {
  return (
    <div
      ref={mapContainerRef}
      className={styles.map}
      aria-label={MAP_ARIA_LABEL}
    />
  );
}
