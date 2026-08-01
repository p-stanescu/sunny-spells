import type { NationalPark } from '../types/geoLocationDataTypes.ts';

import { nationalParkBoundaries } from './boundaries/nationalParkBoundaries.ts';

export const northumberland = {
  id: 'northumberland',
  name: 'Northumberland',
  designation: 'national-park',
  boundary: nationalParkBoundaries.northumberland,
  points: [
    {
      id: 'kielder-castle',
      name: 'Kielder Castle',
      coordinate: {
        lat: 55.23434,
        lon: -2.579,
      },
      type: 'metoffice-auto-weather-station',
      zone: 'west',
      populationRank: 0,
    },
    {
      id: 'elsdon',
      name: 'Elsdon',
      coordinate: {
        lat: 55.23404,
        lon: -2.099947,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 1,
    },
    {
      id: 'falstone',
      name: 'Falstone',
      coordinate: {
        lat: 55.180484,
        lon: -2.435595,
      },
      type: 'settlement',
      zone: 'south-west',
      populationRank: 2,
    },
    {
      id: 'ingram',
      name: 'Ingram',
      coordinate: {
        lat: 55.4409,
        lon: -1.9738,
      },
      type: 'settlement',
      zone: 'north-east',
      populationRank: 3,
    },
    {
      id: 'harbottle',
      name: 'Harbottle',
      coordinate: {
        lat: 55.337934,
        lon: -2.118061,
      },
      type: 'settlement',
      zone: 'east',
      populationRank: 4,
    },
    {
      id: 'alwinton',
      name: 'Alwinton',
      coordinate: {
        lat: 55.35075,
        lon: -2.128213,
      },
      type: 'settlement',
      zone: 'central',
      populationRank: 5,
    },
    {
      id: 'greenhaugh',
      name: 'Greenhaugh',
      coordinate: {
        lat: 55.179379,
        lon: -2.323047,
      },
      type: 'settlement',
      zone: 'south-west',
      populationRank: 6,
    },
    {
      id: 'kirknewton',
      name: 'Kirknewton',
      coordinate: {
        lat: 55.565818,
        lon: -2.137818,
      },
      type: 'settlement',
      zone: 'north',
      populationRank: 7,
    },
  ],
} as const satisfies NationalPark;
