import type { NationalPark } from '../types/geoLocationDataTypes.ts';

import { nationalParkBoundaries } from './boundaries/nationalParkBoundaries.ts';

export const lakeDistrict = {
  id: 'lake-district',
  name: 'Lake District',
  designation: 'national-park',
  boundary: nationalParkBoundaries.lakeDistrict,
  points: [
    {
      id: 'blencathra',
      name: 'Blencathra',
      coordinate: {
        lat: 54.61946,
        lon: -3.07914,
      },
      type: 'metoffice-auto-weather-station',
      zone: 'north',
      populationRank: 0,
    },
    {
      id: 'keswick',
      name: 'Keswick',
      coordinate: {
        lat: 54.60111,
        lon: -3.13444,
      },
      type: 'settlement',
      zone: 'north',
      populationRank: 1,
    },
    {
      id: 'windermere',
      name: 'Windermere',
      coordinate: {
        lat: 54.37948,
        lon: -2.9062,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 2,
    },
    {
      id: 'ambleside',
      name: 'Ambleside',
      coordinate: {
        lat: 54.4287,
        lon: -2.9614,
      },
      type: 'settlement',
      zone: 'east',
      populationRank: 3,
    },
    {
      id: 'coniston',
      name: 'Coniston',
      coordinate: {
        lat: 54.36892,
        lon: -3.07347,
      },
      type: 'settlement',
      zone: 'south',
      populationRank: 4,
    },
    {
      id: 'grasmere',
      name: 'Grasmere',
      coordinate: {
        lat: 54.45939,
        lon: -3.02437,
      },
      type: 'settlement',
      zone: 'central',
      populationRank: 5,
    },
    {
      id: 'glenridding',
      name: 'Glenridding',
      coordinate: {
        lat: 54.5443,
        lon: -2.9499,
      },
      type: 'settlement',
      zone: 'north-east',
      populationRank: 6,
    },
    {
      id: 'hawkshead',
      name: 'Hawkshead',
      coordinate: {
        lat: 54.37453,
        lon: -2.99982,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 7,
    },
    {
      id: 'boot',
      name: 'Boot',
      coordinate: {
        lat: 54.39841,
        lon: -3.26955,
      },
      type: 'settlement',
      zone: 'south-west',
      populationRank: 8,
    },
  ],
} as const satisfies NationalPark;
