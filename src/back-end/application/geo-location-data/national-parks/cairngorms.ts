import type { NationalPark } from '../types/geoLocationDataTypes.ts';

import { nationalParkBoundaries } from './boundaries/nationalParkBoundaries.ts';

export const cairngorms = {
  id: 'cairngorms',
  name: 'Cairngorms',
  designation: 'national-park',
  boundary: nationalParkBoundaries.cairngorms,
  points: [
    {
      id: 'cairngorm-summit',
      name: 'Cairngorm Summit',
      coordinate: {
        lat: 57.11636,
        lon: -3.64165,
      },
      type: 'metoffice-auto-weather-station',
      zone: 'central',
      populationRank: 0,
    },
    {
      id: 'aviemore',
      name: 'Aviemore',
      coordinate: {
        lat: 57.19449,
        lon: -3.82381,
      },
      type: 'settlement',
      zone: 'north-west',
      populationRank: 1,
    },
    {
      id: 'grantown-on-spey',
      name: 'Grantown-on-Spey',
      coordinate: {
        lat: 57.33041,
        lon: -3.60963,
      },
      type: 'settlement',
      zone: 'north',
      populationRank: 2,
    },
    {
      id: 'ballater',
      name: 'Ballater',
      coordinate: {
        lat: 57.04942,
        lon: -3.0403,
      },
      type: 'settlement',
      zone: 'east',
      populationRank: 3,
    },
    {
      id: 'kingussie',
      name: 'Kingussie',
      coordinate: {
        lat: 57.08092,
        lon: -4.05263,
      },
      type: 'settlement',
      zone: 'west',
      populationRank: 4,
    },
    {
      id: 'newtonmore',
      name: 'Newtonmore',
      coordinate: {
        lat: 57.06567,
        lon: -4.1191,
      },
      type: 'settlement',
      zone: 'south-west',
      populationRank: 5,
    },
    {
      id: 'braemar',
      name: 'Braemar',
      coordinate: {
        lat: 57.00658,
        lon: -3.39984,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 6,
    },
    {
      id: 'tomintoul',
      name: 'Tomintoul',
      coordinate: {
        lat: 57.25083,
        lon: -3.37804,
      },
      type: 'settlement',
      zone: 'north-east',
      populationRank: 7,
    },
  ],
} as const satisfies NationalPark;
