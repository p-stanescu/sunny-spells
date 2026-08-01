import type { NationalPark } from '../types/geoLocationDataTypes.ts';

import { nationalParkBoundaries } from './boundaries/nationalParkBoundaries.ts';

export const broads = {
  id: 'broads',
  name: 'The Broads',
  designation: 'national-park',
  boundary: nationalParkBoundaries.broads,
  points: [
    {
      id: 'neatishead',
      name: 'Neatishead',
      coordinate: {
        lat: 52.71383,
        lon: 1.47324,
      },
      type: 'metoffice-auto-weather-station',
      zone: 'north',
      populationRank: 0,
    },
    {
      id: 'wroxham',
      name: 'Wroxham',
      coordinate: {
        lat: 52.70431,
        lon: 1.40731,
      },
      type: 'settlement',
      zone: 'north-west',
      populationRank: 1,
    },
    {
      id: 'stalham',
      name: 'Stalham',
      coordinate: {
        lat: 52.76807,
        lon: 1.51776,
      },
      type: 'settlement',
      zone: 'north-east',
      populationRank: 2,
    },
    {
      id: 'beccles',
      name: 'Beccles',
      coordinate: {
        lat: 52.4594,
        lon: 1.5647,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 3,
    },
    {
      id: 'acle',
      name: 'Acle',
      coordinate: {
        lat: 52.63828,
        lon: 1.55064,
      },
      type: 'settlement',
      zone: 'east',
      populationRank: 4,
    },
    {
      id: 'loddon',
      name: 'Loddon',
      coordinate: {
        lat: 52.53546,
        lon: 1.48127,
      },
      type: 'settlement',
      zone: 'south',
      populationRank: 5,
    },
    {
      id: 'reedham',
      name: 'Reedham',
      coordinate: {
        lat: 52.56053,
        lon: 1.57003,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 6,
    },
    {
      id: 'horning',
      name: 'Horning',
      coordinate: {
        lat: 52.7022,
        lon: 1.4665,
      },
      type: 'settlement',
      zone: 'central',
      populationRank: 7,
    },
    {
      id: 'potter-heigham',
      name: 'Potter Heigham',
      coordinate: {
        lat: 52.71664,
        lon: 1.57474,
      },
      type: 'settlement',
      zone: 'east',
      populationRank: 8,
    },
  ],
} as const satisfies NationalPark;
