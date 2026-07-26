import {
  createElement,
  useRef,
  type FunctionComponent,
  type ReactElement,
} from 'react';

import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { MapOverlayLifecycleParameters } from '../overlay-lifecycle/types/mapOverlayLifecycleTypes.ts';
import { MapView, type MapViewProperties } from '../presentation/MapView.tsx';
import type {
  MapContainerReference,
  MapInstanceReference,
  MapViewModelParameters,
} from '../types/mapViewModelTypes.ts';

export type MapContainerProperties = {
  weatherData: GeoLocationWeatherData | undefined;
};

type MapContainerDependencies<MapInstance> = {
  useMapViewModel(
    parameters: MapViewModelParameters,
  ): MapInstanceReference<MapInstance>;
  useMapOverlayLifecycle(
    parameters: MapOverlayLifecycleParameters<MapInstance>,
  ): void;
};

/**
 * Creates the map container component from independent map and overlay
 * view-model hooks.
 *
 * @param dependencies - The map and overlay model hooks owned by this container.
 * @returns A `FunctionComponent<MapContainerProperties>` connecting model and view.
 */
export function createMapContainer<MapInstance>({
  useMapOverlayLifecycle,
  useMapViewModel,
}: MapContainerDependencies<MapInstance>): FunctionComponent<MapContainerProperties> {
  /**
   * Owns the map element ref, composes the independent models through their
   * references, and renders the presentation-only `MapView`.
   *
   * @param properties - The current optional national-park weather data.
   * @returns A `ReactElement` containing the configured `MapView`.
   */
  const MapContainer = ({
    weatherData,
  }: MapContainerProperties): ReactElement => {
    const mapContainerRef: MapContainerReference = useRef<HTMLDivElement>(null);

    const mapViewModelParameters = {
      mapContainerRef,
    };

    const mapInstanceRef = useMapViewModel(mapViewModelParameters);

    const mapOverlayLifecycleParameters = {
      mapInstanceRef,
      weatherData,
    };

    useMapOverlayLifecycle(mapOverlayLifecycleParameters);

    const mapViewProperties: MapViewProperties = {
      mapAriaLabel: 'Interactive map of UK national parks',
      mapContainerRef,
    };

    const mapView = createElement(MapView, mapViewProperties);

    return mapView;
  };

  return MapContainer;
}
