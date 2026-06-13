import type { NationalPark } from '../types/geoLocationDataTypes.ts';

export const dartmoor = {
  id: 'dartmoor',
  name: 'Dartmoor',
  designation: 'national-park',
  points: [],
} as const satisfies NationalPark;
