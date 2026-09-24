import type {
  GeoLocationData,
  GeographicCoordinate,
} from '../geo-location-data/types/geoLocationDataTypes.ts';
import { extractGeoLocationPoints } from '../geo-location-data/extractGeoLocationPoints.ts';

export function extractCoordinates(
  geoLocationData: GeoLocationData,
): GeographicCoordinate[] {
  const geoLocationPoints = extractGeoLocationPoints(geoLocationData);

  const coordinates = geoLocationPoints.map(
    (geoLocationPoint) => geoLocationPoint.coordinate,
  );

  return coordinates;
}
