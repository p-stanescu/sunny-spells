import type { NationalPark } from '../types/geoLocationDataTypes.ts';

import { nationalParkBoundaries } from './boundaries/nationalParkBoundaries.ts';

export const eryri = {
  id: 'eryri',
  name: 'Eryri',
  designation: 'national-park',
  boundary: nationalParkBoundaries.eryri,
  points: [
    {
      id: 'capel-curig-no-3',
      name: 'Capel Curig No 3',
      coordinate: {
        lat: 53.09389,
        lon: -3.94016,
      },
      type: 'metoffice-auto-weather-station',
      zone: 'north',
      populationRank: 0,
    },
    {
      id: 'dolgellau',
      name: 'Dolgellau',
      coordinate: {
        lat: 52.74215,
        lon: -3.8844,
      },
      type: 'settlement',
      zone: 'south',
      populationRank: 1,
    },
    {
      id: 'y-bala',
      name: 'Y Bala',
      coordinate: {
        lat: 52.90972,
        lon: -3.60139,
      },
      type: 'settlement',
      zone: 'east',
      populationRank: 2,
    },
    {
      id: 'llanberis',
      name: 'Llanberis',
      coordinate: {
        lat: 53.118,
        lon: -4.12755,
      },
      type: 'settlement',
      zone: 'north-west',
      populationRank: 3,
    },
    {
      id: 'harlech',
      name: 'Harlech',
      coordinate: {
        lat: 52.8588,
        lon: -4.1075,
      },
      type: 'settlement',
      zone: 'west',
      populationRank: 4,
    },
    {
      id: 'aberdyfi',
      name: 'Aberdyfi',
      coordinate: {
        lat: 52.54396,
        lon: -4.04609,
      },
      type: 'settlement',
      zone: 'south-west',
      populationRank: 5,
    },
    {
      id: 'betws-y-coed',
      name: 'Betws-y-coed',
      coordinate: {
        lat: 53.09309,
        lon: -3.80104,
      },
      type: 'settlement',
      zone: 'north-east',
      populationRank: 6,
    },
    {
      id: 'beddgelert',
      name: 'Beddgelert',
      coordinate: {
        lat: 53.0117,
        lon: -4.10299,
      },
      type: 'settlement',
      zone: 'central',
      populationRank: 7,
    },
    {
      id: 'trawsfynydd',
      name: 'Trawsfynydd',
      coordinate: {
        lat: 52.90106,
        lon: -3.9238,
      },
      type: 'settlement',
      zone: 'central',
      populationRank: 8,
    },
  ],
} as const satisfies NationalPark;
