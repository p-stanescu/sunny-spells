import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type {
  WeatherPointFeature,
  WeatherPointFeatureCollection,
} from '../types/mapGeoJsonTypes.ts';

export function createWeatherPointFeatureCollection(
  weatherData: GeoLocationWeatherData,
): WeatherPointFeatureCollection {
  const { nationalParks } = weatherData;

  const nationalParkList = Object.values(nationalParks);

  const weatherPointFeatures = nationalParkList.flatMap((park) => {
    const { name: parkName, points } = park;

    const parkWeatherPointFeatures = points.map((point) => {
      const { coordinate, id, name, populationRank, weather } = point;

      const measuredTemperature = weather.temperature.value;

      const roundedTemperature = Math.round(measuredTemperature);

      const temperatureLabel = `${roundedTemperature}°C`;

      const coordinates: [number, number] = [coordinate.lon, coordinate.lat];

      const weatherPointFeature: WeatherPointFeature = {
        type: 'Feature',
        properties: {
          id,
          name,
          parkName,
          populationRank,
          temperature: roundedTemperature,
          temperatureLabel,
        },
        geometry: {
          type: 'Point',
          coordinates,
        },
      };

      return weatherPointFeature;
    });

    return parkWeatherPointFeatures;
  });

  const weatherPointFeatureCollection: WeatherPointFeatureCollection = {
    type: 'FeatureCollection',
    features: weatherPointFeatures,
  };

  return weatherPointFeatureCollection;
}
