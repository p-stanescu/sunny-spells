import {
  createElement,
  useRef,
  type FunctionComponent,
  type ReactElement,
} from 'react';

import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { MapDataLayerLifecycleParameters } from '../data-layer-lifecycle/types/mapDataLayerLifecycleTypes.ts';
import type {
  MapContainerReference,
  MapInstanceReference,
  MapViewModelParameters,
} from '../map-lifecycle/types/mapViewModelTypes.ts';
import { MapView, type MapViewProperties } from '../presentation/MapView.tsx';

export type MapContainerProperties = {
  weatherData: GeoLocationWeatherData | undefined;
};

type MapContainerDependencies<MapInstance> = {
  useMapViewModel(
    parameters: MapViewModelParameters,
  ): MapInstanceReference<MapInstance>;
  useMapDataLayerLifecycle(
    parameters: MapDataLayerLifecycleParameters<MapInstance>,
  ): void;
};

/**
 * Creates the map container component from independent map and data-layer
 * view-model hooks.
 *
 * @param dependencies - The map and data-layer model hooks owned by this container.
 * @returns A `FunctionComponent<MapContainerProperties>` connecting model and view.
 */
export function createMapContainer<MapInstance>({
  useMapDataLayerLifecycle,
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

    const mapDataLayerLifecycleParameters = {
      mapInstanceRef,
      weatherData,
    };

    useMapDataLayerLifecycle(mapDataLayerLifecycleParameters);

    const mapViewProperties: MapViewProperties = {
      mapContainerRef,
    };

    const mapView = createElement(MapView, mapViewProperties);

    return mapView;
  };

  return MapContainer;
}
