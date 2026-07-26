import { describe, expect, it } from 'vitest';

import type {
  GeoLocationWeatherData,
  WeatherDataPoint,
} from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { createWeatherPointFeatureCollection } from '../../data-layer-presentation/weather-points/utilities/createWeatherPointFeatureCollection.ts';

describe('createWeatherPointFeatureCollection', () => {
  it('creates GeoJSON points with longitude-first coordinates and rounded temperatures', () => {
    const weatherData = createWeatherData({
      northYorkMoors: {
        id: 'north-york-moors',
        name: 'North York Moors',
        designation: 'national-park',
        points: [
          createPoint({
            id: 'fylingdales',
            name: 'Fylingdales',
            coordinate: {
              lat: 54.35857,
              lon: -0.66999,
            },
            populationRank: 0,
            temperature: 14.6,
          }),
          createPoint({
            id: 'whitby',
            name: 'Whitby',
            coordinate: {
              lat: 54.4877,
              lon: -0.6149,
            },
            populationRank: 1,
            temperature: 12.2,
          }),
        ],
      },
      cairngorms: {
        id: 'cairngorms',
        name: 'Cairngorms',
        designation: 'national-park',
        points: [
          createPoint({
            id: 'cairngorm-summit',
            name: 'Cairngorm Summit',
            coordinate: {
              lat: 57.11636,
              lon: -3.64165,
            },
            populationRank: 0,
            temperature: -2.6,
          }),
        ],
      },
    });

    expect(createWeatherPointFeatureCollection(weatherData)).toEqual({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: {
            id: 'fylingdales',
            name: 'Fylingdales',
            parkName: 'North York Moors',
            populationRank: 0,
            temperature: 15,
            temperatureLabel: '15°C',
          },
          geometry: {
            type: 'Point',
            coordinates: [-0.66999, 54.35857],
          },
        },
        {
          type: 'Feature',
          properties: {
            id: 'whitby',
            name: 'Whitby',
            parkName: 'North York Moors',
            populationRank: 1,
            temperature: 12,
            temperatureLabel: '12°C',
          },
          geometry: {
            type: 'Point',
            coordinates: [-0.6149, 54.4877],
          },
        },
        {
          type: 'Feature',
          properties: {
            id: 'cairngorm-summit',
            name: 'Cairngorm Summit',
            parkName: 'Cairngorms',
            populationRank: 0,
            temperature: -3,
            temperatureLabel: '-3°C',
          },
          geometry: {
            type: 'Point',
            coordinates: [-3.64165, 57.11636],
          },
        },
      ],
    });
  });

  it('creates an empty feature collection when there are no national parks', () => {
    expect(createWeatherPointFeatureCollection(createWeatherData({}))).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });

  it('creates an empty feature collection when parks contain no points', () => {
    const weatherData = createWeatherData({
      northYorkMoors: {
        id: 'north-york-moors',
        name: 'North York Moors',
        designation: 'national-park',
        points: [],
      },
    });

    expect(createWeatherPointFeatureCollection(weatherData)).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });
});

function createWeatherData(
  nationalParks: GeoLocationWeatherData['nationalParks'],
): GeoLocationWeatherData {
  return {
    generatedAt: '2026-07-25T12:00:00.000Z',
    nationalParks,
  };
}

function createPoint({
  id,
  name,
  coordinate,
  populationRank,
  temperature,
}: {
  id: string;
  name: string;
  coordinate: WeatherDataPoint['coordinate'];
  populationRank: number;
  temperature: number;
}): WeatherDataPoint {
  return {
    id,
    name,
    coordinate,
    type: 'settlement',
    zone: 'central',
    populationRank,
    weather: {
      temperature: {
        value: temperature,
        unit: 'celsius',
      },
    },
  };
}
