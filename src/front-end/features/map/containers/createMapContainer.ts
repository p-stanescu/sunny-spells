import {
  createElement,
  useRef,
  type FunctionComponent,
  type ReactElement,
} from 'react';

import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import {
  MapView,
  type MapViewProperties,
} from '../presentation/MapView.tsx';
import type {
  MapContainerReference,
  MapViewModelParameters,
} from '../types/mapViewModelTypes.ts';

export type MapContainerProperties = {
  weatherData: GeoLocationWeatherData | undefined;
};

type MapContainerDependencies = {
  useMapViewModel(parameters: MapViewModelParameters): void;
};

/**
 * Creates the map container component from an injected map view-model hook.
 *
 * @param dependencies - The map model hook owned by this container.
 * @returns A `FunctionComponent<MapContainerProperties>` connecting model and view.
 */
export function createMapContainer({
  useMapViewModel,
}: MapContainerDependencies): FunctionComponent<MapContainerProperties> {
  /**
   * Owns the map element ref, supplies it and current weather data to the map
   * model, and renders the presentation-only `MapView`.
   *
   * @param properties - The current optional national-park weather data.
   * @returns A `ReactElement` containing the configured `MapView`.
   */
  const MapContainer = ({
    weatherData,
  }: MapContainerProperties): ReactElement => {
    const mapContainerRef: MapContainerReference =
      useRef<HTMLDivElement>(null);

    const mapViewModelParameters = {
      mapContainerRef,
      weatherData,
    };

    useMapViewModel(mapViewModelParameters);

    const mapViewProperties: MapViewProperties = {
      mapAriaLabel: 'Interactive map of UK national parks',
      mapContainerRef,
    };

    const mapView = createElement(MapView, mapViewProperties);

    return mapView;
  };

  return MapContainer;
}
