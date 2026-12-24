import type { NationalParkKey } from '../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import { getNationalParkIdentity } from '../../../utilities/getNationalParkIdentity.ts';
import type { NationalParkLabelFeature } from './types/nationalParkRenderingTypes.ts';

export function createParkLabel(
  parkKey: NationalParkKey,
  coordinates: [longitude: number, latitude: number],
  minZoom: number,
  label?: string,
): NationalParkLabelFeature {
  const park = getNationalParkIdentity(parkKey);

  return {
    type: 'Feature',
    properties: { ...park, label: label ?? park.name, minZoom },
    geometry: { type: 'Point', coordinates },
  };
}
