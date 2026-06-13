import type { NationalPark } from '../types/geoLocationDataTypes.ts';

export const eryri = {
  id: 'eryri',
  name: 'Eryri',
  designation: 'national-park',
  points: [],
} as const satisfies NationalPark;
