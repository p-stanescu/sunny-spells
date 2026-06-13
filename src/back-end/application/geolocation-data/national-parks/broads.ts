import type { NationalPark } from '../types/geoLocationDataTypes.ts';

export const broads = {
  id: 'broads',
  name: 'The Broads',
  designation: 'national-park',
  points: [],
} as const satisfies NationalPark;
