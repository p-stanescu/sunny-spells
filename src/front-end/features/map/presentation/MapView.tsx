import type { MapContainerReference } from '../types/mapViewModelTypes.ts';
import * as styles from './mapView.css.ts';

export type MapViewProperties = {
  mapAriaLabel: string;
  mapContainerRef: MapContainerReference;
};

/**
 * Renders the presentation-only DOM element into which the map implementation
 * draws its canvas and controls.
 *
 * @param properties - The accessible label and ref for the map container.
 * @returns A JSX map-container element without model or infrastructure logic.
 */
export function MapView({
  mapAriaLabel,
  mapContainerRef,
}: MapViewProperties) {
  return (
    <div
      ref={mapContainerRef}
      className={styles.map}
      aria-label={mapAriaLabel}
    />
  );
}
