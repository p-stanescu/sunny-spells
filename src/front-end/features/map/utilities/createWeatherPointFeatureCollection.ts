import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { WeatherPointFeatureCollection } from '../types/mapGeoJsonTypes.ts';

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
