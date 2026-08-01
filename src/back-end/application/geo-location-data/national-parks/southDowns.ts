import type { NationalPark } from '../types/geoLocationDataTypes.ts';

import { nationalParkBoundaries } from './boundaries/nationalParkBoundaries.ts';

export const southDowns = {
  id: 'south-downs',
  name: 'South Downs',
  designation: 'national-park',
  boundary: nationalParkBoundaries.southDowns,
  points: [
    {
      id: 'wiggonholt',
      name: 'Wiggonholt',
      coordinate: {
        lat: 50.93765,
        lon: -0.49214,
      },
      type: 'metoffice-auto-weather-station',
      zone: 'central',
      populationRank: 0,
    },
    {
      id: 'lewes',
      name: 'Lewes',
      coordinate: {
        lat: 50.8742,
        lon: 0.00772,
      },
      type: 'settlement',
      zone: 'east',
      populationRank: 1,
    },
    {
      id: 'petersfield',
      name: 'Petersfield',
      coordinate: {
        lat: 51.00495,
        lon: -0.93375,
      },
      type: 'settlement',
      zone: 'west',
      populationRank: 2,
    },
    {
      id: 'midhurst',
      name: 'Midhurst',
      coordinate: {
        lat: 50.98559,
        lon: -0.74003,
      },
      type: 'settlement',
      zone: 'west',
      populationRank: 3,
    },
    {
      id: 'petworth',
      name: 'Petworth',
      coordinate: {
        lat: 50.98693,
        lon: -0.61046,
      },
      type: 'settlement',
      zone: 'central',
      populationRank: 4,
    },
    {
      id: 'arundel',
      name: 'Arundel',
      coordinate: {
        lat: 50.85425,
        lon: -0.55393,
      },
      type: 'settlement',
      zone: 'south',
      populationRank: 5,
    },
    {
      id: 'steyning',
      name: 'Steyning',
      coordinate: {
        lat: 50.88744,
        lon: -0.32787,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 6,
    },
    {
      id: 'alfriston',
      name: 'Alfriston',
      coordinate: {
        lat: 50.80805,
        lon: 0.15652,
      },
      type: 'settlement',
      zone: 'south-east',
      populationRank: 7,
    },
    {
      id: 'east-meon',
      name: 'East Meon',
      coordinate: {
        lat: 50.9953,
        lon: -1.0315,
      },
      type: 'settlement',
      zone: 'north-west',
      populationRank: 8,
    },
  ],
} as const satisfies NationalPark;
