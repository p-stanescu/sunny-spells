import type { NationalPark } from '../types/geoLocationDataTypes.ts';

import { nationalParkBoundaries } from './boundaries/nationalParkBoundaries.ts';

export const peakDistrict = {
  id: 'peak-district',
  name: 'Peak District',
  designation: 'national-park',
  boundary: nationalParkBoundaries.peakDistrict,
  points: [
    {
      id: 'buxton',
      name: 'Buxton',
      coordinate: {
        lat: 53.25769,
        lon: -1.91242,
      },
      type: 'metoffice-manual-weather-station',
      zone: 'west',
      populationRank: 0,
    },
    {
      id: 'bakewell',
      name: 'Bakewell',
      coordinate: {
        lat: 53.21338,
        lon: -1.67481,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 1,
    },
    {
      id: 'hathersage',
      name: 'Hathersage',
      coordinate: {
        lat: 53.33001,
        lon: -1.65635,
      },
      type: 'settlement',
      zone: 'east',
      populationRank: 2,
    },
    {
      id: 'tideswell',
      name: 'Tideswell',
      coordinate: {
        lat: 53.27837,
        lon: -1.77301,
      },
      type: 'settlement',
      zone: 'central',
      populationRank: 3,
    },
    {
      id: 'castleton',
      name: 'Castleton',
      coordinate: {
        lat: 53.34368,
        lon: -1.77651,
      },
      type: 'settlement',
      zone: 'north',
      populationRank: 4,
    },
    {
      id: 'eyam',
      name: 'Eyam',
      coordinate: {
        lat: 53.28419,
        lon: -1.67139,
      },
      type: 'settlement',
      zone: 'east',
      populationRank: 5,
    },
    {
      id: 'hartington',
      name: 'Hartington',
      coordinate: {
        lat: 53.1406,
        lon: -1.80861,
      },
      type: 'settlement',
      zone: 'south-west',
      populationRank: 6,
    },
    {
      id: 'edale',
      name: 'Edale',
      coordinate: {
        lat: 53.36728,
        lon: -1.81576,
      },
      type: 'settlement',
      zone: 'north-west',
      populationRank: 7,
    },
    {
      id: 'alstonefield',
      name: 'Alstonefield',
      coordinate: {
        lat: 53.09727,
        lon: -1.8059,
      },
      type: 'settlement',
      zone: 'south',
      populationRank: 8,
    },
  ],
} as const satisfies NationalPark;
