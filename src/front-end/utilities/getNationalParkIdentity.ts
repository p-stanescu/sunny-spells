import { nationalParks } from '../../back-end/application/geo-location-data/national-parks/nationalParks.ts';
import type {
  NationalPark,
  NationalParkKey,
} from '../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

export function getNationalParkIdentity(
  parkKey: NationalParkKey,
): Pick<NationalPark, 'id' | 'name'> {
  const { id, name } = nationalParks[parkKey];

  const identity = { id, name };

  return identity;
}
