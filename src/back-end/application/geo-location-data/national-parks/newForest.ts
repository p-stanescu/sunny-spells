import type { NationalPark } from '../types/geoLocationDataTypes.ts';

export const newForest = {
  id: 'new-forest',
  name: 'New Forest',
  designation: 'national-park',
  points: [],
} as const satisfies NationalPark;
