import type { NationalPark } from '../types/geoLocationDataTypes.ts';

export const bannauBrycheiniog = {
  id: 'bannau-brycheiniog',
  name: 'Bannau Brycheiniog',
  designation: 'national-park',
  points: [],
} as const satisfies NationalPark;
