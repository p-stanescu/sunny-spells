import type { NationalPark } from '../types/geoLocationDataTypes.ts';

import { nationalParkBoundaries } from './boundaries/nationalParkBoundaries.ts';

export const lochLomondAndTheTrossachs = {
  id: 'loch-lomond-and-the-trossachs',
  name: 'Loch Lomond & The Trossachs',
  designation: 'national-park',
  boundary: nationalParkBoundaries.lochLomondAndTheTrossachs,
  points: [
    {
      id: 'gartocharn-portnellan-farm',
      name: 'Gartocharn, Portnellan Farm',
      coordinate: {
        lat: 56.04809,
        lon: -4.56591,
      },
      type: 'metoffice-manual-weather-station',
      zone: 'south',
      populationRank: 0,
    },
    {
      id: 'balloch',
      name: 'Balloch',
      coordinate: {
        lat: 56.00293,
        lon: -4.58352,
      },
      type: 'settlement',
      zone: 'south',
      populationRank: 1,
    },
    {
      id: 'callander',
      name: 'Callander',
      coordinate: {
        lat: 56.24369,
        lon: -4.2148,
      },
      type: 'settlement',
      zone: 'east',
      populationRank: 2,
    },
    {
      id: 'killin',
      name: 'Killin',
      coordinate: {
        lat: 56.46935,
        lon: -4.31921,
      },
      type: 'settlement',
      zone: 'north',
      populationRank: 3,
    },
    {
      id: 'aberfoyle',
      name: 'Aberfoyle',
      coordinate: {
        lat: 56.17865,
        lon: -4.3847,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 4,
    },
    {
      id: 'luss',
      name: 'Luss',
      coordinate: {
        lat: 56.10149,
        lon: -4.6376,
      },
      type: 'settlement',
      zone: 'south-west',
      populationRank: 5,
    },
    {
      id: 'arrochar',
      name: 'Arrochar',
      coordinate: {
        lat: 56.2,
        lon: -4.7333,
      },
      type: 'settlement',
      zone: 'west',
      populationRank: 6,
    },
    {
      id: 'crianlarich',
      name: 'Crianlarich',
      coordinate: {
        lat: 56.39314,
        lon: -4.61902,
      },
      type: 'settlement',
      zone: 'north-west',
      populationRank: 7,
    },
    {
      id: 'lochearnhead',
      name: 'Lochearnhead',
      coordinate: {
        lat: 56.3867,
        lon: -4.2846,
      },
      type: 'settlement',
      zone: 'north-east',
      populationRank: 8,
    },
  ],
} as const satisfies NationalPark;
