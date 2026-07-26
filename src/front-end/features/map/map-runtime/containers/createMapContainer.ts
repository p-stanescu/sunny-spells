import {
  createElement,
  useRef,
  type FunctionComponent,
  type ReactElement,
} from 'react';

import type {
  MapContainerReference,
  MapViewModelParameters,
} from '../map-lifecycle/types/mapViewModelTypes.ts';
import { MapView, type MapViewProperties } from '../presentation/MapView.tsx';

type MapContainerDependencies = {
  useMapViewModel(parameters: MapViewModelParameters): void;
};

/**
 * Creates the map container component from its map lifecycle view-model hook.
 *
 * @param dependencies - The map lifecycle model hook owned by this container.
 * @returns A `FunctionComponent` connecting the map model and view.
 */
export function createMapContainer({
  useMapViewModel,
}: MapContainerDependencies): FunctionComponent {
  /**
   * Owns the map element ref, invokes the map model, and renders the
   * presentation-only `MapView`.
   *
   * @returns A `ReactElement` containing the configured `MapView`.
   */
  const MapContainer = (): ReactElement => {
    const mapContainerRef: MapContainerReference = useRef<HTMLDivElement>(null);

    const mapViewModelParameters = {
      mapContainerRef,
    };

    useMapViewModel(mapViewModelParameters);

    const mapViewProperties: MapViewProperties = {
      mapContainerRef,
    };

    const mapView = createElement(MapView, mapViewProperties);

    return mapView;
  };

  return MapContainer;
}
