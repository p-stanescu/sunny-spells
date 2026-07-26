import type maplibregl from 'maplibre-gl';

import type { GeoLocationWeatherData } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { NATIONAL_PARK_BOUNDARY_SOURCE_ID } from '../../../data-layer-presentation/national-park-boundary/configuration/nationalParkBoundaryLayerConfiguration.ts';
import { initializeNationalParkBoundaryLayers } from '../../../data-layer-presentation/national-park-boundary/utilities/initializeNationalParkBoundaryLayers.ts';
import { updateNationalParkBoundarySource } from '../../../data-layer-presentation/national-park-boundary/utilities/updateNationalParkBoundarySource.ts';
import { WEATHER_POINTS_SOURCE_ID } from '../../../data-layer-presentation/weather-points/configuration/weatherPointLayerConfiguration.ts';
import { initializeWeatherPointLayers } from '../../../data-layer-presentation/weather-points/utilities/initializeWeatherPointLayers.ts';
import { updateWeatherPointSource } from '../../../data-layer-presentation/weather-points/utilities/updateWeatherPointSource.ts';
import { isStyleLoaded, onMapLoad, onceMapLoad } from './mapLibreMapEvents.ts';

/**
 * Finds the MapLibre boundary source and delegates its GeoJSON update to the
 * MapLibre-independent boundary presentation.
 *
 * @param map - The MapLibre map containing the boundary source.
 * @param weatherData - The current weather and national-park boundary data.
 * @returns `void`; the source is updated when it is available.
 */
function updateMapNationalParkBoundarySource(
  map: maplibregl.Map,
  weatherData: GeoLocationWeatherData,
): void {
  const boundarySource = map.getSource<maplibregl.GeoJSONSource>(
    NATIONAL_PARK_BOUNDARY_SOURCE_ID,
  );

  const updateParameters = {
    source: boundarySource,
    weatherData,
  };

  updateNationalParkBoundarySource(updateParameters);
}

/**
 * Finds the MapLibre weather-point source and delegates its GeoJSON update to
 * the weather-point presentation.
 *
 * @param map - The MapLibre map containing the weather-point source.
 * @param weatherData - The current national-park weather data.
 * @returns `void`; the source is updated when it is available.
 */
function updateMapWeatherPointSource(
  map: maplibregl.Map,
  weatherData: GeoLocationWeatherData,
): void {
  const weatherPointSource = map.getSource<maplibregl.GeoJSONSource>(
    WEATHER_POINTS_SOURCE_ID,
  );

  const updateParameters = {
    source: weatherPointSource,
    weatherData,
  };

  updateWeatherPointSource(updateParameters);
}

const mapEvents = {
  onMapLoad,
  onceMapLoad,
  isStyleLoaded,
};

const dataLayerOperations = {
  initializeNationalParkBoundaryLayers,
  initializeWeatherPointLayers,
  updateNationalParkBoundarySource: updateMapNationalParkBoundarySource,
  updateWeatherPointSource: updateMapWeatherPointSource,
};

export const mapLibreDataLayerLifecycleAdapter = {
  mapEvents,
  dataLayerOperations,
};
