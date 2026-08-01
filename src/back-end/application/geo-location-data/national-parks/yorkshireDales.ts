import type { NationalPark } from '../types/geoLocationDataTypes.ts';

import { nationalParkBoundaries } from './boundaries/nationalParkBoundaries.ts';

export const yorkshireDales = {
  id: 'yorkshire-dales',
  name: 'Yorkshire Dales',
  designation: 'national-park',
  boundary: nationalParkBoundaries.yorkshireDales,
  points: [
    {
      id: 'bainbridge',
      name: 'Bainbridge',
      coordinate: {
        lat: 54.30811,
        lon: -2.09973,
      },
      type: 'metoffice-auto-weather-station',
      zone: 'central',
      populationRank: 0,
    },
    {
      id: 'sedbergh',
      name: 'Sedbergh',
      coordinate: {
        lat: 54.32123,
        lon: -2.52514,
      },
      type: 'settlement',
      zone: 'north-west',
      populationRank: 1,
    },
    {
      id: 'hawes',
      name: 'Hawes',
      coordinate: {
        lat: 54.30383,
        lon: -2.19687,
      },
      type: 'settlement',
      zone: 'central',
      populationRank: 2,
    },
    {
      id: 'grassington',
      name: 'Grassington',
      coordinate: {
        lat: 54.06924,
        lon: -1.99844,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 3,
    },
    {
      id: 'reeth',
      name: 'Reeth',
      coordinate: {
        lat: 54.383,
        lon: -1.933,
      },
      type: 'settlement',
      zone: 'north-east',
      populationRank: 4,
    },
    {
      id: 'dent',
      name: 'Dent',
      coordinate: {
        lat: 54.27775,
        lon: -2.45476,
      },
      type: 'settlement',
      zone: 'west',
      populationRank: 5,
    },
    {
      id: 'horton-in-ribblesdale',
      name: 'Horton-in-Ribblesdale',
      coordinate: {
        lat: 54.1456,
        lon: -2.2929,
      },
      type: 'settlement',
      zone: 'south-west',
      populationRank: 6,
    },
    {
      id: 'malham',
      name: 'Malham',
      coordinate: {
        lat: 54.061,
        lon: -2.153,
      },
      type: 'settlement',
      zone: 'south',
      populationRank: 7,
    },
  ],
} as const satisfies NationalPark;
