import type { NationalPark } from '../types/geoLocationDataTypes.ts';

export const exmoor = {
  id: 'exmoor',
  name: 'Exmoor',
  designation: 'national-park',
  points: [],
} as const satisfies NationalPark;
