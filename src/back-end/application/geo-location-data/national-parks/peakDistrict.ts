import type { NationalPark } from '../types/geoLocationDataTypes.ts';

export const peakDistrict = {
  id: 'peak-district',
  name: 'Peak District',
  designation: 'national-park',
  points: [],
} as const satisfies NationalPark;
