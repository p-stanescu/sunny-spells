import type { NationalPark } from '../types/geoLocationDataTypes.ts';

export const lochLomondAndTheTrossachs = {
  id: 'loch-lomond-and-the-trossachs',
  name: 'Loch Lomond & The Trossachs',
  designation: 'national-park',
  points: [],
} as const satisfies NationalPark;
