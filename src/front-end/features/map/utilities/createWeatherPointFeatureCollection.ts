import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

export type WeatherPointFeatureCollection = Readonly<{
  type: 'FeatureCollection';
  features: ReadonlyArray<{
    type: 'Feature';
    properties: {
      id: string;
      name: string;
      parkName: string;
      populationRank: number;
      temperature: number;
      temperatureLabel: string;
    };
    geometry: {
      type: 'Point';
      coordinates: [number, number];
    };
  }>;
}>;

export function createWeatherPointFeatureCollection(
  weatherData: GeoLocationWeatherData,
): WeatherPointFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: Object.values(weatherData.nationalParks).flatMap((park) =>
      park.points.map((point) => {
        const temperature = Math.round(point.weather.temperature.value);

        return {
          type: 'Feature',
          properties: {
            id: point.id,
            name: point.name,
            parkName: park.name,
            populationRank: point.populationRank,
            temperature,
            temperatureLabel: `${temperature}°C`,
          },
          geometry: {
            type: 'Point',
            coordinates: [point.coordinate.lon, point.coordinate.lat],
          },
        };
      }),
    ),
  };
}
