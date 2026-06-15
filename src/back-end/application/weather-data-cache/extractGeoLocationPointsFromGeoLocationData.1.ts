import type { GeoLocationPoint } from '../geo-location-data/types/geoLocationDataTypes.ts';
import type { GeoLocationDataWithPoints } from './types/createWeatherDataCacheTypes.ts';

export function extractGeoLocationPointsFromGeoLocationData<
  TDataWithNationalParkPoints extends GeoLocationDataWithPoints,
>(geoLocationData: TDataWithNationalParkPoints): GeoLocationPoint[] {
  const geoLocationPoints: GeoLocationPoint[] = [];

  const { nationalParks } = geoLocationData;

  for (const nationalParkKey in nationalParks) {
    const nationalPark = nationalParks[nationalParkKey];

    const { points } = nationalPark;

    geoLocationPoints.push(...points);
  }

  return geoLocationPoints;
}
