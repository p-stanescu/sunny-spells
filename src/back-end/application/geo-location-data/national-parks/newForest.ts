import type { NationalPark } from '../types/geoLocationDataTypes.ts';

import { nationalParkBoundaries } from './boundaries/nationalParkBoundaries.ts';

export const newForest = {
  id: 'new-forest',
  name: 'New Forest',
  designation: 'national-park',
  boundary: nationalParkBoundaries.newForest,
  points: [
    {
      id: 'bisterne',
      name: 'Bisterne',
      coordinate: {
        lat: 50.80508,
        lon: -1.78429,
      },
      type: 'metoffice-manual-weather-station',
      zone: 'west',
      populationRank: 0,
    },
    {
      id: 'brockenhurst',
      name: 'Brockenhurst',
      coordinate: {
        lat: 50.81936,
        lon: -1.57303,
      },
      type: 'settlement',
      zone: 'central',
      populationRank: 1,
    },
    {
      id: 'lyndhurst',
      name: 'Lyndhurst',
      coordinate: {
        lat: 50.87259,
        lon: -1.57691,
      },
      type: 'settlement',
      zone: 'north',
      populationRank: 2,
    },
    {
      id: 'ashurst',
      name: 'Ashurst',
      coordinate: {
        lat: 50.89122,
        lon: -1.52508,
      },
      type: 'settlement',
      zone: 'north-east',
      populationRank: 3,
    },
    {
      id: 'sway',
      name: 'Sway',
      coordinate: {
        lat: 50.785,
        lon: -1.608,
      },
      type: 'settlement',
      zone: 'south-west',
      populationRank: 4,
    },
    {
      id: 'burley',
      name: 'Burley',
      coordinate: {
        lat: 50.82642,
        lon: -1.70173,
      },
      type: 'settlement',
      zone: 'west',
      populationRank: 5,
    },
    {
      id: 'beaulieu',
      name: 'Beaulieu',
      coordinate: {
        lat: 50.81502,
        lon: -1.45112,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 6,
    },
    {
      id: 'cadnam',
      name: 'Cadnam',
      coordinate: {
        lat: 50.9204,
        lon: -1.5797,
      },
      type: 'settlement',
      zone: 'north-west',
      populationRank: 7,
    },
  ],
} as const satisfies NationalPark;
