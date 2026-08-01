import type { NationalPark } from '../types/geoLocationDataTypes.ts';

import { nationalParkBoundaries } from './boundaries/nationalParkBoundaries.ts';

export const pembrokeshireCoast = {
  id: 'pembrokeshire-coast',
  name: 'Pembrokeshire Coast',
  designation: 'national-park',
  boundary: nationalParkBoundaries.pembrokeshireCoast,
  points: [
    {
      id: 'whitesands',
      name: 'Whitesands',
      coordinate: {
        lat: 51.8945,
        lon: -5.28442,
      },
      type: 'metoffice-manual-weather-station',
      zone: 'north-west',
      populationRank: 0,
    },
    {
      id: 'tenby',
      name: 'Tenby',
      coordinate: {
        lat: 51.67279,
        lon: -4.70447,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 1,
    },
    {
      id: 'st-davids',
      name: 'St Davids',
      coordinate: {
        lat: 51.8812,
        lon: -5.266,
      },
      type: 'settlement',
      zone: 'north-west',
      populationRank: 2,
    },
    {
      id: 'newport-pembrokeshire',
      name: 'Newport',
      coordinate: {
        lat: 52.01972,
        lon: -4.83611,
      },
      type: 'settlement',
      zone: 'north',
      populationRank: 3,
    },
    {
      id: 'solva',
      name: 'Solva',
      coordinate: {
        lat: 51.87404,
        lon: -5.19683,
      },
      type: 'settlement',
      zone: 'west',
      populationRank: 4,
    },
    {
      id: 'broad-haven',
      name: 'Broad Haven',
      coordinate: {
        lat: 51.78321,
        lon: -5.09885,
      },
      type: 'settlement',
      zone: 'central',
      populationRank: 5,
    },
    {
      id: 'dale',
      name: 'Dale',
      coordinate: {
        lat: 51.70417,
        lon: -5.16933,
      },
      type: 'settlement',
      zone: 'south-west',
      populationRank: 6,
    },
    {
      id: 'angle',
      name: 'Angle',
      coordinate: {
        lat: 51.68487,
        lon: -5.09585,
      },
      type: 'settlement',
      zone: 'south',
      populationRank: 7,
    },
    {
      id: 'bosherston',
      name: 'Bosherston',
      coordinate: {
        lat: 51.61518,
        lon: -4.93931,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 8,
    },
  ],
} as const satisfies NationalPark;
