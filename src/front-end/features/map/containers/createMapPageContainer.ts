import {
  createElement,
  type ComponentType,
  type FunctionComponent,
  type ReactElement,
} from 'react';

import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { MapContainerProperties } from '../map-runtime/containers/createMapContainer.ts';
import * as styles from './mapPageContainer.css.ts';

type WeatherDataCacheResult = {
  data: GeoLocationWeatherData | undefined;
};

type MapPageContainerDependencies = {
  MapContainer: ComponentType<MapContainerProperties>;
  useWeatherDataCache(): WeatherDataCacheResult;
};

/**
 * Creates the page container from independent weather-data and map-container
 * dependencies.
 *
 * @param dependencies - The weather hook and child map container to compose.
 * @returns A page container component with return type `ReactElement`.
 */
export function createMapPageContainer({
  MapContainer,
  useWeatherDataCache,
}: MapPageContainerDependencies): FunctionComponent {
  /**
   * Reads current weather data and passes it into the map container without
   * owning or invoking the map model.
   *
   * @returns A `ReactElement` containing the map page and its child container.
   */
  const MapPageContainer = (): ReactElement => {
    const { data: weatherData } = useWeatherDataCache();

    const mapContainerProperties: MapContainerProperties = {
      weatherData,
    };

    const mapContainer = createElement(MapContainer, mapContainerProperties);

    const mapPage = createElement(
      'main',
      {
        className: styles.page,
      },
      mapContainer,
    );

    return mapPage;
  };

  return MapPageContainer;
}
