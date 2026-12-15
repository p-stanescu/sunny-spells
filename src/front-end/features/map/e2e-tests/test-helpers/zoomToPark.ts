import type { MapHandle } from 'geowright';
import type { GeographicCoordinate } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

export async function zoomToPark(
  map: MapHandle,
  { lon: lng, lat }: GeographicCoordinate,
): Promise<void> {
  for (let step = 0; step < 4; step += 1) {
    await map.doubleTapAt({ lng, lat });
  }
}
