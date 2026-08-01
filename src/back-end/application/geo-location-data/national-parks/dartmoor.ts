import type { NationalPark } from '../types/geoLocationDataTypes.ts';

import { nationalParkBoundaries } from './boundaries/nationalParkBoundaries.ts';

export const dartmoor = {
  id: 'dartmoor',
  name: 'Dartmoor',
  designation: 'national-park',
  boundary: nationalParkBoundaries.dartmoor,
  points: [
    {
      id: 'north-hessary-tor',
      name: 'North Hessary Tor',
      coordinate: {
        lat: 50.55,
        lon: -4,
      },
      type: 'metoffice-auto-weather-station',
      zone: 'central',
      populationRank: 0,
    },
    {
      id: 'ashburton',
      name: 'Ashburton',
      coordinate: {
        lat: 50.51577,
        lon: -3.7514,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 1,
    },
    {
      id: 'yelverton',
      name: 'Yelverton',
      coordinate: {
        lat: 50.4929,
        lon: -4.08382,
      },
      type: 'settlement',
      zone: 'south-west',
      populationRank: 2,
    },
    {
      id: 'south-brent',
      name: 'South Brent',
      coordinate: {
        lat: 50.4264,
        lon: -3.8347,
      },
      type: 'settlement',
      zone: 'south',
      populationRank: 3,
    },
    {
      id: 'moretonhampstead',
      name: 'Moretonhampstead',
      coordinate: {
        lat: 50.65968,
        lon: -3.76789,
      },
      type: 'settlement',
      zone: 'north-east',
      populationRank: 4,
    },
    {
      id: 'chagford',
      name: 'Chagford',
      coordinate: {
        lat: 50.67277,
        lon: -3.84035,
      },
      type: 'settlement',
      zone: 'north',
      populationRank: 5,
    },
    {
      id: 'princetown',
      name: 'Princetown',
      coordinate: {
        lat: 50.5437,
        lon: -3.9887,
      },
      type: 'settlement',
      zone: 'central',
      populationRank: 6,
    },
    {
      id: 'lydford',
      name: 'Lydford',
      coordinate: {
        lat: 50.6459,
        lon: -4.1106,
      },
      type: 'settlement',
      zone: 'north-west',
      populationRank: 7,
    },
    {
      id: 'widecombe-in-the-moor',
      name: 'Widecombe-in-the-Moor',
      coordinate: {
        lat: 50.5765,
        lon: -3.8117,
      },
      type: 'settlement',
      zone: 'east',
      populationRank: 8,
    },
  ],
} as const satisfies NationalPark;
