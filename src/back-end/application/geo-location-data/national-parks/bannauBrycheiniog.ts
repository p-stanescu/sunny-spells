import type { NationalPark } from '../types/geoLocationDataTypes.ts';

import { nationalParkBoundaries } from './boundaries/nationalParkBoundaries.ts';

export const bannauBrycheiniog = {
  id: 'bannau-brycheiniog',
  name: 'Bannau Brycheiniog',
  designation: 'national-park',
  boundary: nationalParkBoundaries.bannauBrycheiniog,
  points: [
    {
      id: 'libanus',
      name: 'Libanus',
      coordinate: {
        lat: 51.92402,
        lon: -3.48781,
      },
      type: 'metoffice-auto-weather-station',
      zone: 'central',
      populationRank: 0,
    },
    {
      id: 'brecon',
      name: 'Brecon',
      coordinate: {
        lat: 51.9463,
        lon: -3.3846,
      },
      type: 'settlement',
      zone: 'central',
      populationRank: 1,
    },
    {
      id: 'crickhowell',
      name: 'Crickhowell',
      coordinate: {
        lat: 51.85894,
        lon: -3.13705,
      },
      type: 'settlement',
      zone: 'east',
      populationRank: 2,
    },
    {
      id: 'hay-on-wye',
      name: 'Hay-on-Wye',
      coordinate: {
        lat: 52.07446,
        lon: -3.12431,
      },
      type: 'settlement',
      zone: 'north-east',
      populationRank: 3,
    },
    {
      id: 'llandovery',
      name: 'Llandovery',
      coordinate: {
        lat: 51.9947,
        lon: -3.7964,
      },
      type: 'settlement',
      zone: 'west',
      populationRank: 4,
    },
    {
      id: 'talgarth',
      name: 'Talgarth',
      coordinate: {
        lat: 51.9958,
        lon: -3.2353,
      },
      type: 'settlement',
      zone: 'north-east',
      populationRank: 5,
    },
    {
      id: 'sennybridge',
      name: 'Sennybridge',
      coordinate: {
        lat: 51.9455,
        lon: -3.5723,
      },
      type: 'settlement',
      zone: 'north-west',
      populationRank: 6,
    },
    {
      id: 'llangorse',
      name: 'Llangorse',
      coordinate: {
        lat: 51.93367,
        lon: -3.26851,
      },
      type: 'settlement',
      zone: 'east',
      populationRank: 7,
    },
    {
      id: 'penderyn',
      name: 'Penderyn',
      coordinate: {
        lat: 51.7618,
        lon: -3.5217,
      },
      type: 'settlement',
      zone: 'south-west',
      populationRank: 8,
    },
  ],
} as const satisfies NationalPark;
