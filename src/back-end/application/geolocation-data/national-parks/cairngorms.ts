import type { NationalPark } from '../types/geoLocationDataTypes.ts';

export const cairngorms = {
  id: 'cairngorms',
  name: 'Cairngorms',
  designation: 'national-park',
  points: [],
} as const satisfies NationalPark;
