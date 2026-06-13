import type { NationalPark } from '../types/geoLocationDataTypes.ts';

export const yorkshireDales = {
  id: 'yorkshire-dales',
  name: 'Yorkshire Dales',
  designation: 'national-park',
  points: [],
} as const satisfies NationalPark;
