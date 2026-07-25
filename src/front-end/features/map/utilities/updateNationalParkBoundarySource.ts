import type maplibregl from 'maplibre-gl';

import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { createNationalParkBoundaryFeatureCollection } from './createNationalParkBoundaryFeatureCollection.ts';

const NATIONAL_PARK_BOUNDARIES_SOURCE_ID = 'national-park-boundaries';

export function updateNationalParkBoundarySource({
  map,
  weatherData,
}: {
  map: maplibregl.Map;
  weatherData: GeoLocationWeatherData;
}): void {
  const boundaryFeatureCollection =
    createNationalParkBoundaryFeatureCollection(weatherData);

  const source = map.getSource(NATIONAL_PARK_BOUNDARIES_SOURCE_ID) as
    | maplibregl.GeoJSONSource
    | undefined;

  if (!source) {
    return;
  }

  source.setData(boundaryFeatureCollection);
}
