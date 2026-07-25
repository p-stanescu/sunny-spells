import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import {
  createNationalParkBoundaryFeatureCollection,
  type NationalParkBoundaryFeatureCollection,
} from './createNationalParkBoundaryFeatureCollection.ts';

type NationalParkBoundarySource = {
  setData(data: NationalParkBoundaryFeatureCollection): unknown;
};

export function updateNationalParkBoundarySource({
  source,
  weatherData,
}: {
  source: NationalParkBoundarySource | undefined;
  weatherData: GeoLocationWeatherData;
}): void {
  const boundaryFeatureCollection =
    createNationalParkBoundaryFeatureCollection(weatherData);

  if (!source) {
    return;
  }

  source.setData(boundaryFeatureCollection);
}
