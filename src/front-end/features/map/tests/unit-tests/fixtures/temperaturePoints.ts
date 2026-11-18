import type { FeatureCollection, Point } from 'geojson';
import type { WeatherDataPoint } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

export const temperatures: FeatureCollection<
  Point,
  Pick<WeatherDataPoint, 'populationRank'> & { temperatureLabel: string }
> = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        populationRank: 0,
        temperatureLabel: '15°C',
      },
      geometry: { type: 'Point', coordinates: [-0.67, 54.36] },
    },
  ],
};
