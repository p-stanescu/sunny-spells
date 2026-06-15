import type { GeographicCoordinate } from '../geo-location-data/types/geoLocationDataTypes.ts';
import { extractCoordinatesFromGeoLocationPoints } from './extractCoordinatesFromGeoLocationPoints.ts';
import { extractGeoLocationPointsFromGeoLocationData } from './extractGeoLocationPointsFromGeoLocationData.1.ts';
import type { GeoLocationDataWithPoints } from './types/createWeatherDataCacheTypes.ts';

export function getCoordinatesFromGeoLocationData<
  TGeoLocationData extends GeoLocationDataWithPoints,
>(geoLocationData: TGeoLocationData): GeographicCoordinate[] {
  const geoLocationPoints =
    extractGeoLocationPointsFromGeoLocationData(geoLocationData);

  const coordinates =
    extractCoordinatesFromGeoLocationPoints(geoLocationPoints);

  return coordinates;
}
