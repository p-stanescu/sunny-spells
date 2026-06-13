import type { NationalPark } from '../types/geoLocationDataTypes.ts';

export const southDowns = {
  id: 'south-downs',
  name: 'South Downs',
  designation: 'national-park',
  points: [],
} as const satisfies NationalPark;
