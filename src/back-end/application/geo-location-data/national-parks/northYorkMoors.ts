import type { NationalPark } from '../types/geoLocationDataTypes.ts';

import { nationalParkBoundaries } from './boundaries/nationalParkBoundaries.ts';

export const northYorkMoors = {
  id: 'north-york-moors',
  name: 'North York Moors',
  designation: 'national-park',
  boundary: nationalParkBoundaries.northYorkMoors,
  points: [
    {
      id: 'fylingdales',
      name: 'Fylingdales',
      coordinate: {
        lat: 54.35857,
        lon: -0.66999,
      },
      type: 'metoffice-auto-weather-station',
      zone: 'north-east',
      populationRank: 0,
    },
    {
      id: 'whitby',
      name: 'Whitby',
      coordinate: {
        lat: 54.4877,
        lon: -0.6149,
      },
      type: 'settlement',
      zone: 'north-east',
      populationRank: 1,
    },
    {
      id: 'thornton-le-dale',
      name: 'Thornton-le-Dale',
      coordinate: {
        lat: 54.236,
        lon: -0.72,
      },
      type: 'settlement',
      zone: 'south',
      populationRank: 2,
    },
    {
      id: 'danby',
      name: 'Danby',
      coordinate: {
        lat: 54.466,
        lon: -0.91,
      },
      type: 'settlement',
      zone: 'north',
      populationRank: 3,
    },
    {
      id: 'glaisdale',
      name: 'Glaisdale',
      coordinate: {
        lat: 54.439,
        lon: -0.793,
      },
      type: 'settlement',
      zone: 'north',
      populationRank: 4,
    },
    {
      id: 'osmotherley',
      name: 'Osmotherley',
      coordinate: {
        lat: 54.368,
        lon: -1.299,
      },
      type: 'settlement',
      zone: 'west',
      populationRank: 5,
    },
    {
      id: 'goathland',
      name: 'Goathland',
      coordinate: {
        lat: 54.4003,
        lon: -0.7136,
      },
      type: 'settlement',
      zone: 'central',
      populationRank: 6,
    },
    {
      id: 'helmsley',
      name: 'Helmsley',
      coordinate: {
        lat: 54.2469,
        lon: -1.0569,
      },
      type: 'settlement',
      zone: 'south-west',
      populationRank: 7,
    },
  ],
} as const satisfies NationalPark;
