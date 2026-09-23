import type { NationalPark } from '../../../geo-location-data/types/geoLocationDataTypes.ts';

type GeoLocationDataStub = Readonly<{
  nationalParks: Record<string, NationalPark>;
}>;

export const geoLocationDataStub = {
  nationalParks: {
    northYorkMoors: {
      id: 'north-york-moors',
      name: 'North York Moors',
      designation: 'national-park',
      points: [
        {
          id: 'fylingdales',
          name: 'Fylingdales',
          coordinate: {
            lat: 54.35857,
            lon: -0.66999,
          },
          type: 'metoffice-auto-weather-station',
          zone: 'north-east',
          populationRank: 0,
        },
        {
          id: 'whitby',
          name: 'Whitby',
          coordinate: {
            lat: 54.4877,
            lon: -0.6149,
          },
          type: 'settlement',
          zone: 'north-east',
          populationRank: 1,
        },
      ],
    },
    broads: {
      id: 'broads',
      name: 'The Broads',
      designation: 'national-park',
      points: [
        {
          id: 'wroxham',
          name: 'Wroxham',
          coordinate: {
            lat: 52.706,
            lon: 1.409,
          },
          type: 'settlement',
          zone: 'central',
          populationRank: 1,
        },
      ],
    },
  },
} satisfies GeoLocationDataStub;

export const invalidGeoLocationDataStub = {
  nationalParks: {
    northYorkMoors: {
      id: 'north-york-moors',
      name: 'North York Moors',
      designation: 'national-park',
      points: [
        {
          id: 'fylingdales',
          name: 'Fylingdales',
          coordinate: {
            lat: 54.35857,
            lon: -0.66999,
          },
          type: 'metoffice-auto-weather-station',
          zone: 'north-east',
          populationRank: 0,
        },
      ],
    },
  },
} satisfies GeoLocationDataStub;
