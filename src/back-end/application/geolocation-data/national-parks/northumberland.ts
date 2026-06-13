import type { NationalPark } from '../types/geoLocationDataTypes.ts';

export const northumberland = {
  id: 'northumberland',
  name: 'Northumberland',
  designation: 'national-park',
  points: [],
} as const satisfies NationalPark;
