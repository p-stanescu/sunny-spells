import type { NationalPark } from '../types/geoLocationDataTypes.ts';

export const pembrokeshireCoast = {
  id: 'pembrokeshire-coast',
  name: 'Pembrokeshire Coast',
  designation: 'national-park',
  points: [],
} as const satisfies NationalPark;
