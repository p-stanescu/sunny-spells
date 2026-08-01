import type { NationalPark } from '../types/geoLocationDataTypes.ts';

import { nationalParkBoundaries } from './boundaries/nationalParkBoundaries.ts';

export const exmoor = {
  id: 'exmoor',
  name: 'Exmoor',
  designation: 'national-park',
  boundary: nationalParkBoundaries.exmoor,
  points: [
    {
      id: 'liscombe',
      name: 'Liscombe',
      coordinate: {
        lat: 51.08636,
        lon: -3.60775,
      },
      type: 'metoffice-auto-weather-station',
      zone: 'south',
      populationRank: 0,
    },
    {
      id: 'porlock',
      name: 'Porlock',
      coordinate: {
        lat: 51.2086,
        lon: -3.5957,
      },
      type: 'settlement',
      zone: 'north-east',
      populationRank: 1,
    },
    {
      id: 'dulverton',
      name: 'Dulverton',
      coordinate: {
        lat: 51.04013,
        lon: -3.55009,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 2,
    },
    {
      id: 'lynton',
      name: 'Lynton',
      coordinate: {
        lat: 51.22965,
        lon: -3.8401,
      },
      type: 'settlement',
      zone: 'north-west',
      populationRank: 3,
    },
    {
      id: 'dunster',
      name: 'Dunster',
      coordinate: {
        lat: 51.1836,
        lon: -3.4468,
      },
      type: 'settlement',
      zone: 'east',
      populationRank: 4,
    },
    {
      id: 'exford',
      name: 'Exford',
      coordinate: {
        lat: 51.13366,
        lon: -3.6402,
      },
      type: 'settlement',
      zone: 'central',
      populationRank: 5,
    },
    {
      id: 'parracombe',
      name: 'Parracombe',
      coordinate: {
        lat: 51.18832,
        lon: -3.90951,
      },
      type: 'settlement',
      zone: 'west',
      populationRank: 6,
    },
    {
      id: 'withypool',
      name: 'Withypool',
      coordinate: {
        lat: 51.10747,
        lon: -3.6498,
      },
      type: 'settlement',
      zone: 'south-west',
      populationRank: 7,
    },
    {
      id: 'simonsbath',
      name: 'Simonsbath',
      coordinate: {
        lat: 51.13893,
        lon: -3.75583,
      },
      type: 'settlement',
      zone: 'north',
      populationRank: 8,
    },
  ],
} as const satisfies NationalPark;
