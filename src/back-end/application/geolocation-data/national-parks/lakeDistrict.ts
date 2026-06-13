import type { NationalPark } from '../types/geoLocationDataTypes.ts';

export const lakeDistrict = {
  id: 'lake-district',
  name: 'Lake District',
  designation: 'national-park',
  points: [],
} as const satisfies NationalPark;
